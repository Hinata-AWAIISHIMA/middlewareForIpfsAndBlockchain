'use strict'

const uploadFile = async (ipfs, callback) => {
    try {
        // ファイルデータ
        const fileContent = 'Hello, this is a sample file to store on IPFS!';
        
        // IPFSにファイルを追加
        const result = await ipfs.add({ content: fileContent });
        
        // CIDを出力
        console.log('File uploaded successfully!');
        console.log(`CID: ${result.path}`);
        callback(null, result.path);
    } catch (error) {
        console.error('Error uploading file:', error);
        callback(error, null);
    }
};
  
// uploadFile();

module.exports = {
    uploadFile: uploadFile,
}