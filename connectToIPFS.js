// my ipfs peer ID: 12D3KooWKnPAd4UpNuFnyVFoe8WxGVnXdgz7ZhaTFmC7C4KNQSeQ

// const IPFS = require('ipfs-http-client');


// ローカルのIPFSノードに接続
// const ipfs = IPFS.create({ host: 'localhost', port: '5001', protocol: 'http' });

// (async () => {
//     const IPFS = await import('ipfs-http-client');
//     const ipfs = IPFS.create({ host: 'localhost', port: '5001', protocol: 'http' });
// })();

async function connectToIPFS(callback) {
    try {
        const IPFS = await import('ipfs-http-client');
        const ipfs = IPFS.create({ host: 'localhost', port: '5001', protocol: 'http' });
        callback(null, ipfs);
    } catch (error) {
        callback(error, null);
    }
    
}

module.exports = {
    connectToIPFS: connectToIPFS,
}