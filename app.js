'use strict'

const connectToIPFS = require(`${__dirname}/connectToIPFS`);
const getFile = require(`${__dirname}/getFileFromIPFS`);
const uploadFile = require(`${__dirname}/uploadFileToIPFS`);

connectToIPFS.connectToIPFS((err, result) => {
    if (!err) {
        const ipfs = result;
        uploadFile.uploadFile(ipfs,(err, result) => {
            if (!err) {
                const cid = result;
                getFile.getFile(ipfs, cid, (err, result) => {
                    if (!err) {
                        console.log('File content:', result);
                    } else {
                        console.log("getFile is failed: ", {error: err.toString()});
                    }
                });
            } else {
                console.log("uploadFile is failed: ", {error: err.toString()});
            }
        });
    } else {
        console.log("connectToIPFS is failed: ", {error: err.toString()});
    }
});