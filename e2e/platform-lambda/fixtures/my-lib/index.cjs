const answer = require(`./build/${process.arch}/probe.node`);

module.exports = key => {
    const { label } = require(`./data/${key}.json`);
    return label + answer();
};
