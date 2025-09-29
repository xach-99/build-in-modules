import fs from "fs/promises";
import path from "path";

const extensions = ["jpg", "mp3", "pdf", "txt"];
const command = process.argv[2];

const testD = path.join(process.cwd(), "test");
const resultD = path.join(process.cwd(), "result");

if (command === "create") {
    create();
} else if (command === "organize") {
    organize();
}

async function create() {
    await fs.mkdir(testD, { recursive: true });

    for (let i = 1; i <= 150; i++) {
        const extension = extensions[Math.floor(Math.random() * extensions.length)];
        const filePath = path.join(testD, `${i}.${extension}`);
        await fs.writeFile(filePath, `file ${i}`);
    }
}

async function organize() {
    await fs.mkdir(resultD, { recursive: true });

    const files = await fs.readdir(testD);

    for (const file of files) {
        const extension = path.extname(file).slice(1);
        const sourcePath = path.join(testD, file);
        const targetFolder = path.join(resultD, extension);

        await fs.mkdir(targetFolder, { recursive: true });

        const targetPath = path.join(targetFolder, file);
        await fs.rename(sourcePath, targetPath);
    }
}