const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\madhi\\OneDrive\\Bureau\\هند\\casbah-algeria';
const searchStr = `onerror="this.style.background='linear-gradient(135deg,#1B4F72,#C1440E)';this.src=''"`;
const replaceStr = `onerror="this.onerror=null; this.src='https://picsum.photos/' + (this.width || 800) + '/' + (this.height || 600) + '?random=' + Math.floor(Math.random() * 100);"`;

fs.readdirSync(dir).forEach(file => {
    if (file.endsWith('.html')) {
        const filePath = path.join(dir, file);
        let content = fs.readFileSync(filePath, 'utf8');
        if (content.includes(searchStr)) {
            content = content.split(searchStr).join(replaceStr);
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`Updated ${file}`);
        }
    }
});
