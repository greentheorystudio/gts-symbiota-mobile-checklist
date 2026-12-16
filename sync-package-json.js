import fs from 'node:fs';

if(fs.existsSync('./src-capacitor/package.json')) {
    const rawRootJson = fs.readFileSync('./package.json', 'utf-8');
    const rawCapJson = fs.readFileSync('./src-capacitor/package.json', 'utf-8');
    const rootPkg = JSON.parse(rawRootJson.toString('utf-8'));
    const capPkg = JSON.parse(rawCapJson.toString('utf-8'));

    capPkg.name = rootPkg.name;
    capPkg.version = rootPkg.version;
    capPkg.description = rootPkg.description;
    capPkg.author = rootPkg.author;
    fs.writeFileSync('./src-capacitor/package.json', JSON.stringify(capPkg, null, 2) + '\n', 'utf8');
}
