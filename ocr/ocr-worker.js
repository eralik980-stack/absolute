/* Tesseract worker for BoviID. The language model ships as JSON (eng.data.json) because some static
   hosts refuse .gz/.traineddata files; this wrapper answers the worker's request for the model
   from that JSON, then starts the stock worker. Nothing is fetched from other sites. */
(function () {
  var realFetch = self.fetch.bind(self);
  var here = self.location.href.replace(/[^/]*$/, "");
  self.fetch = function (url, opts) {
    if (String(url).indexOf(".traineddata") !== -1) {
      return realFetch(here + "eng.data.json").then(function (r) { return r.json(); }).then(function (j) {
        var bin = atob(j.b64), a = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
        return new Response(a);
      });
    }
    return realFetch(url, opts);
  };
  importScripts(here + "worker.min.js");
})();
