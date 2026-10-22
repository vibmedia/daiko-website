const fs = require('fs');
const path = require('path');

const files = fs.readdirSync(__dirname).filter(f => f.endsWith('.html'));

files.forEach(file => {
  const filePath = path.join(__dirname, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Replace header logo
  const logoRegex = /<div class="brand-logo">[\s\S]*?<\/div>\s*<div class="brand-subtitle">[\s\S]*?<\/div>/g;
  content = content.replace(logoRegex, '<img src="/images/logo.png" alt="Daiko Industrial Solutions" style="height: 48px; width: auto;">');

  // Replace footer logo (currently it's <a href="index.html" class="footer-logo">DAIKO Industrial</a>)
  const footerLogoRegex = /<a href="index.html" class="footer-logo">.*?<\/a>/g;
  content = content.replace(footerLogoRegex, '<a href="index.html" class="footer-logo"><img src="/images/logo.png" alt="Daiko Industrial Solutions" style="height: 40px; width: auto;"></a>');

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated ${file}`);
});
