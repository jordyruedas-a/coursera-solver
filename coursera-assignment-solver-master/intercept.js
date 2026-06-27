// This content script runs in an isolated world and cannot directly patch
// the page's `window`. To intercept page fetch/XHR we must inject a script
// into the page DOM so it runs in the page's context.
(function () {
    function pageInterceptor() {
        // 1. Save references to original networking features
        const originalFetch = window.fetch;
        const originalXHROpen = XMLHttpRequest.prototype.open;
        const originalXHRSend = XMLHttpRequest.prototype.send;

        // 2. Setup the bridge to talk to content.js
        class InterceptBus {
            send(url, contentType, responseData, requestData) {
                window.postMessage({
                    source: "auto-coursera-interceptor",
                    url: url,
                    contentType: contentType,
                    response: responseData,
                    request: requestData
                }, "*");
            }
        }
        const messageBus = new InterceptBus();

        // 3. Patch window.fetch
        window.fetch = async function (resource, initParams) {
            try {
                // Let the request pass normally
                const response = await originalFetch.apply(this, arguments);

                // Clone and parse what we can without breaking things
                const responseClone = response.clone();
                const url = responseClone.url;
                const contentType = responseClone.headers.get("content-type") || "";

                let responseBody;
                if (contentType && contentType.includes("application/json")) {
                    try {
                        responseBody = await responseClone.json();
                    } catch (e) {
                        console.error("Error parsing intercepted JSON", e);
                    }
                }

                // Capture request tokens & headers
                const requestData = {
                    url: url,
                    method: initParams && initParams.method ? initParams.method : "GET",
                    headers: initParams && initParams.headers ? Array.from(new Headers(initParams.headers).entries()) : [],
                    body: initParams && initParams.body ? initParams.body : undefined,
                    status: responseClone.status,
                    statusText: responseClone.statusText
                };

                // Send captured data to content.js
                messageBus.send(url, contentType, responseBody, requestData);

                return response;
            } catch (error) {
                console.error("Fetch intercept error:", error);
                throw error;
            }
        };

        // 4. Patch XMLHttpRequest
        XMLHttpRequest.prototype.open = function (method, url) {
            this._interceptUrl = url;
            this._interceptMethod = method;
            this._interceptHeaders = {};
            return originalXHROpen.apply(this, arguments);
        };

        XMLHttpRequest.prototype.send = function (body) {
            this.addEventListener('load', function () {
                const url = this.responseURL || this._interceptUrl;
                const contentType = this.getResponseHeader('content-type') || "";
                let responseData;

                if (contentType && contentType.includes("application/json")) {
                    try {
                        responseData = JSON.parse(this.responseText);
                    } catch(e) { }
                }

                const requestData = {
                    url: url,
                    method: this._interceptMethod,
                    headers: this._interceptHeaders,
                    body: body,
                    status: this.status,
                    statusText: this.statusText
                };

                messageBus.send(url, contentType, responseData, requestData);
            });

            return originalXHRSend.apply(this, arguments);
        };

        console.log("✅ AutoCoursera Interceptor Successfully Attached (page context)!");
    }

    // Inject the interceptor into the page so it runs with page privileges
    try {
        const script = document.createElement('script');
        script.textContent = '(' + pageInterceptor.toString() + ')();';
        (document.head || document.documentElement).appendChild(script);
        script.parentNode.removeChild(script);
    } catch (e) {
        console.error('Failed to inject interceptor into page:', e);
    }
})();
