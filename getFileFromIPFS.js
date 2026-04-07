'use strict'

const getFile = async (ipfs, cid, callback) => {
    try {
        // CIDを指定してファイルを取得
        const fileBuffer = [];
        for await (const chunk of ipfs.cat(cid)) {
            fileBuffer.push(chunk);
        }
        
        // ファイル内容を文字列に変換して表示
        const fileContent = Buffer.concat(fileBuffer).toString();
        callback(null, fileContent);
    } catch (error) {
        console.error('Error fetching file:', error);
        callback(error, null);
    }
};
  
// アップロードしたファイルのCIDを指定して取得
// getFile('YOUR_CID_HERE');

module.exports = {
    getFile: getFile,
}