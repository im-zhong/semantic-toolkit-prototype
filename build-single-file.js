const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, 'out');
const htmlPath = path.join(outDir, 'index.html');
const outputPath = path.join(__dirname, 'single-file.html');

let html = fs.readFileSync(htmlPath, 'utf8');

// 内联CSS - 匹配所有link标签中的stylesheet
const cssRegex = /<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g;
html = html.replace(cssRegex, (match, href) => {
    const cssPath = path.join(outDir, href.startsWith('/') ? href.slice(1) : href);
    if (fs.existsSync(cssPath)) {
        const cssContent = fs.readFileSync(cssPath, 'utf8');
        return `<style>${cssContent}</style>`;
    }
    return match;
});

// 内联JS - 匹配所有script标签中的src
const jsRegex = /<script([^>]*)src="([^"]+)"([^>]*)><\/script>/g;
html = html.replace(jsRegex, (match, attrsBefore, src, attrsAfter) => {
    const jsPath = path.join(outDir, src.startsWith('/') ? src.slice(1) : src);
    if (fs.existsSync(jsPath)) {
        const jsContent = fs.readFileSync(jsPath, 'utf8');
        return `<script${attrsBefore}>${jsContent}</script>`;
    }
    return match;
});

// 删除所有外部资源的preconnect和preload
html = html.replace(/<link[^>]*rel="preconnect"[^>]*>/g, '');
html = html.replace(/<link[^>]*rel="preload"[^>]*>/g, '');

// 删除fetchPriority的提示
html = html.replace(/\s+fetchPriority="[^"]*"/g, '');

// 内联favicon
const faviconPath = path.join(outDir, 'favicon.ico');
if (fs.existsSync(faviconPath)) {
    const faviconBuffer = fs.readFileSync(faviconPath);
    const faviconBase64 = faviconBuffer.toString('base64');
    html = html.replace(/href="\/favicon\.ico[^"]*"/g, `href="data:image/x-icon;base64,${faviconBase64}"`);
}

fs.writeFileSync(outputPath, html, 'utf8');
console.log(`Single file HTML created: ${outputPath}`);
console.log(`File size: ${(fs.statSync(outputPath).size / 1024).toFixed(2)} KB`);
