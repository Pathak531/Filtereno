const username = 'pathakshiddhkant';
const password = 'Vitthal@2004';
const cluster = 'cluster0.zhax2.mongodb.net';
const dbname = 'filtereno';

const encodedPassword = encodeURIComponent(password);
const uri = `mongodb+srv://${username}:${encodedPassword}@${cluster}/${dbname}?retryWrites=true&w=majority&appName=Cluster0`;

console.log(`Generated URI: ${uri}`);
