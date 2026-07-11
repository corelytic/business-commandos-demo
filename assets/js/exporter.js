export const Exporter = {
  download(filename, content, type = "application/json") {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  },
  print(html) {
    const win = window.open("", "_blank");
    win.document.write(`<!doctype html><title>Business CommandOS Report</title><style>body{font-family:Arial;padding:32px;color:#111} h1{font-size:30px} section{margin:22px 0} li{margin:8px 0}</style>${html}`);
    win.document.close();
    win.focus();
    win.print();
  }
};
