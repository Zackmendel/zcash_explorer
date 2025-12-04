
export const QUERY_NETWORK_HISTORY = `
query ($network: BitcoinNetwork!, $dateFormat: String!, $from: ISO8601DateTime, $till: ISO8601DateTime) {
  bitcoin(network: $network) {
    transactions(options: {asc: "date.date"}, date: {since: $from, till: $till}) {
      date: date { date(format: $dateFormat) }
      count
      totalFee: feeValue(calculate: sum)
      avgFee: feeValue(calculate: average)
    }
  }
}
`;

export const QUERY_LATEST_BLOCKS = `
query ($network: BitcoinNetwork!, $limit: Int!, $offset: Int!, $from: ISO8601DateTime, $till: ISO8601DateTime) {
  bitcoin(network: $network) {
    blocks(
      options: {desc: "height", limit: $limit, offset: $offset}
      date: {since: $from, till: $till}
    ) {
      timestamp { time(format: "%Y-%m-%d %H:%M:%S") }
      height
      difficulty
      transactionCount
      blockSize
    }
  }
}
`;

export const QUERY_LATEST_TXS = `
query ($network: BitcoinNetwork!, $limit: Int!, $offset: Int!, $from: ISO8601DateTime, $till: ISO8601DateTime) {
  bitcoin(network: $network) {
    transactions(
      options: {desc: "block.timestamp.time", limit: $limit, offset: $offset}
      date: {since: $from, till: $till}
    ) {
      block {
        timestamp { time(format: "%Y-%m-%d %H:%M:%S") }
        height
      }
      index
      hash
      inputCount
      outputCount
      feeValue
      inputValue
    }
  }
}
`;

export const QUERY_TOP_MINERS = `
query ($network: BitcoinNetwork!, $limit: Int!, $offset: Int!, $from: ISO8601DateTime, $till: ISO8601DateTime) {
  bitcoin(network: $network) {
    outputs(
      options: {desc: "reward", asc: "address.address", limit: $limit, offset: $offset}
      time: {since: $from, till: $till}
      txIndex: {is: 0}
      outputDirection: {is: mining}
      outputScriptType: {notIn: ["nulldata", "nonstandard"]}
    ) {
      address: outputAddress {
        address
        annotation
      }
      reward: value
      count(uniq: blocks)
    }
  }
}
`;

export const QUERY_TX_DETAILS = `
query ($network: BitcoinNetwork!, $hash: String!) {
  bitcoin(network: $network) {
    transactions(txHash: {is: $hash}) {
      block {
        height
        timestamp { time(format: "%Y-%m-%d %H:%M:%S") }
      }
      index
      inputCount
      outputCount
      inputValue
      input_value_usd: inputValue(in: USD)
      outputValue
      output_value_usd: outputValue(in: USD)
      feeValue
      fee_value_usd: feeValue(in: USD)
      minedValue
      txVersion
    }
  }
}
`;

export const QUERY_TX_INPUTS = `
query ($network: BitcoinNetwork!, $hash: String!, $limit: Int!, $offset: Int!) {
  bitcoin(network: $network) {
    inputs(
      txHash: {is: $hash}
      options: {asc: "inputIndex", limit: $limit, offset: $offset}
    ) {
      inputIndex
      address: inputAddress { address }
      value
      value_usd: value(in: USD)
    }
  }
}
`;

export const QUERY_TX_OUTPUTS = `
query ($network: BitcoinNetwork!, $hash: String!, $limit: Int!, $offset: Int!) {
  bitcoin(network: $network) {
    outputs(
      txHash: {is: $hash}
      options: {asc: "outputIndex", limit: $limit, offset: $offset}
    ) {
      outputIndex
      address: outputAddress { address }
      value
      value_usd: value(in: USD)
      outputDirection
    }
  }
}
`;

export const QUERY_STATS = `
query ($network: BitcoinNetwork!, $address: String!) {
  bitcoin(network: $network) {
    inputs(inputAddress: {is: $address}) {
      count
      value: value(calculate: sum)
    }
    outputs(outputAddress: {is: $address}) {
      count
      value: value(calculate: sum)
    }
  }
}
`;

export const QUERY_TXS_PAGE = `
query ($network: BitcoinNetwork!, $address: String!, $limit: Int!, $offset: Int!, $from: ISO8601DateTime, $till: ISO8601DateTime) {
  bitcoin(network: $network) {
    transactions(
      options: {desc: "block.timestamp.time", limit: $limit, offset: $offset}
      date: {since: $from, till: $till}
      inputAddress: {is: $address}
    ) {
      block { timestamp { time(format: "%Y-%m-%d %H:%M:%S") } height }
      hash
      feeValue
      inputCount
      outputCount
    }
    stats: transactions(
      options: {asc: "date.date"}
      date: {since: $from, till: $till}
      inputAddress: {is: $address}
    ) {
      date { date(format: "%Y-%m-%d") }
      count
      feeValue
    }
  }
}
`;

export const QUERY_INFLOW = `
query ($network: BitcoinNetwork!, $address: String!, $limit: Int!, $from: ISO8601DateTime, $till: ISO8601DateTime) {
  bitcoin(network: $network) {
    stats: outputs(
      date: {since: $from, till: $till}
      outputAddress: {is: $address}
      options: {asc: "date.date"}
    ) {
      date { date(format: "%Y-%m-%d") }
      count
      value
    }
    types: outputs(
      date: {since: $from, till: $till}
      outputAddress: {is: $address}
    ) {
      outputScriptType { type }
      value(calculate: sum)
    }
    latest: outputs(
      date: {since: $from, till: $till}
      outputAddress: {is: $address}
      options: {desc: "block.timestamp.time", limit: $limit}
    ) {
      block { timestamp { time(format: "%Y-%m-%d %H:%M:%S") } height }
      transaction { hash }
      value
      value_usd: value(in: USD)
      outputScriptType { type }
    }
  }
}
`;

export const QUERY_OUTFLOW = `
query ($network: BitcoinNetwork!, $address: String!, $limit: Int!, $from: ISO8601DateTime, $till: ISO8601DateTime) {
  bitcoin(network: $network) {
    stats: inputs(
      date: {since: $from, till: $till}
      inputAddress: {is: $address}
      options: {asc: "date.date"}
    ) {
      date { date(format: "%Y-%m-%d") }
      count
      value
    }
    types: inputs(
      date: {since: $from, till: $till}
      inputAddress: {is: $address}
    ) {
      count
      value(calculate: sum)
    }
    latest: inputs(
      date: {since: $from, till: $till}
      inputAddress: {is: $address}
      options: {desc: "block.timestamp.time", limit: $limit}
    ) {
      block { timestamp { time(format: "%Y-%m-%d %H:%M:%S") } height }
      transaction { hash }
      inputIndex
      value
      value_usd: value(in: USD)
    }
  }
}
`;

export const QUERY_GRAPH = `
query ($network: BitcoinNetwork!, $address: String!, $inboundDepth: Int!, $outboundDepth: Int!, $limit: Int!, $from: ISO8601DateTime, $till: ISO8601DateTime) {
  bitcoin(network: $network) {
    inbound: coinpath(
      initialAddress: {is: $address}
      depth: {lteq: $inboundDepth}
      options: {direction: inbound, asc: "depth", desc: "amount", limitBy: {each: "depth", limit: $limit}}
      date: {since: $from, till: $till}
    ) {
      sender {
        address
        annotation
      }
      receiver {
        address
        annotation
      }
      amount
      count
    }
    outbound: coinpath(
      initialAddress: {is: $address}
      depth: {lteq: $outboundDepth}
      options: {asc: "depth", desc: "amount", limitBy: {each: "depth", limit: $limit}}
      date: {since: $from, till: $till}
    ) {
      sender {
        address
        annotation
      }
      receiver {
        address
        annotation
      }
      amount
      count
    }
  }
}
`;
