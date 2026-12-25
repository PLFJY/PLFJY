
//  function main(config) {
//    return config
//  }

// Clash Verge Rev Global extended script — v2.1 (2026-10-26)
// Remote rule provider could be found at https://github.com/SynlenceLab/SynlenceRule/blob/main/Rules/README.md
// You just need to edit the User Configuration Region
/*
|--------------------------------------------------------------------------
| 🚀 User Configuration Region
|--------------------------------------------------------------------------
*/

// 1) 内置分组名称
// "当前选择" 分组的名称
const currentSelectName = "🚀 当前选择";

// "自动选择" 分组的名称
const autoSelectName = "♻️ 自动选择";

// "故障转移" 分组的名称
const fallbackSelectName = "🛡️ 故障转移";

// "负载均衡" 分组的名称
const loadBalanceName = "🔮 负载均衡";

// 2) 内置分组检测配置
const builtInPolicyOptions = {
  url: "https://www.gstatic.com/generate_204",
  interval: 600,
  tolerance: 50,
  loadBalanceStrategy: "consistent-hashing"
};

// 3) 附加的 Remote Providers
const extraRemoteRuleProviders = [
  {
    id: "telegram",
    url: "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/Telegram/Telegram.yaml",
    target: currentSelectName
  },
  {
    id: "mozilla",
    url: "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/Mozilla/Mozilla.yaml",
    target: "DIRECT"
  },
  {
    id: "tecent",
    url: "https://cdn.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Tencent/Tencent.yaml",
    target: "DIRECT"
  },
  {
    id: "wechat",
    url: "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/WeChat/WeChat.yaml",
    target: "DIRECT"
  },
  {
    id: "github",
    url: "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/GitHub/GitHub.yaml",
    target: currentSelectName
  }
];

// 4) 自定义代理分组
// 原全局“按节点名称关键字剔除 / 按 server 域名关键字剔除”功能已移除；
// 现在改为在 customProxyGroups 的每个分组内单独配置。
const customProxyGroups = [
  {
    name: "💬 国外AI",
    type: "select",
    /**
     * 按节点名称关键字剔除
     * - 为空数组：不剔除
     * - 有值时：只要节点名称包含任一关键字，就从本分组中剔除
     */
    // 原配置的保守排除条件：仅排除香港节点及含订阅信息关键字的伪节点。
    // “套餐到期 / 剩余流量”是机场展示的信息项，不表示该订阅已到期。
    // 不额外推断过期状态，也不扩大到全局节点筛选。
    excludeProxyNames: ["香港", "剩余", "到期", "HK"],
    rules: [
      "DOMAIN-SUFFIX,grok.com",
      "PROCESS-NAME,codex",
      "DOMAIN-SUFFIX,x.ai",
      "PROCESS-NAME,codex.exe"
    ],
    remoteRuleProviders: [
      {
        id: "copilot",
        url: "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/Copilot/Copilot.yaml"
      },
      {
        id: "openai",
        url: "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/OpenAI/OpenAI.yaml"
      },
      {
        id: "claude",
        url: "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/Claude/Claude.yaml"
      },
      {
        id: "xai",
        url: "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/Xai/Xai.yaml"
      },
      {
        id: "meta_ai",
        url: "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/MetaAi/MetaAi.yaml"
      }
    ]
  },
  {
    name: "🇯🇵 Japan",
    type: "url-test",
    // 明确健康检查配置，避免与其他 url-test 组使用不同的默认间隔。
    url: builtInPolicyOptions.url,
    interval: builtInPolicyOptions.interval,
    tolerance: builtInPolicyOptions.tolerance,
    // 严格的地区组：没有匹配节点时不自动回退到任意国家节点。
    strictProxyFilter: true,
    /**
     * 按节点名称关键字筛选
     * - 为空数组：不启用名称筛选
     * - 有值时：进入筛选模式，仅保留名称命中的节点
     */
    includeProxyNames: ["日本", "🇯🇵", "JP", "Japan"],
    /**
     * 按 server 域名关键字筛选
     * - 为空数组：不启用 server 筛选
     * - 有值时：进入筛选模式，仅保留 server 命中的节点
     */
    includeProxyServers: ["jp"],
    remoteRuleProviders: [
      {
        id: "niconico",
        url: "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/Niconico/Niconico.yaml"
      }
    ]
  },
  {
    name: "Secrete",
    type: "url-test",
    // 明确健康检查配置，避免与其他 url-test 组使用不同的默认间隔。
    url: builtInPolicyOptions.url,
    interval: builtInPolicyOptions.interval,
    tolerance: builtInPolicyOptions.tolerance,
    rules:
      [
        "DOMAIN-SUFFIX,hanime1.me",
        "DOMAIN-SUFFIX,hembed.com"
      ],
    // 严格的地区组：没有匹配节点时不自动回退到任意国家节点。
    strictProxyFilter: true,
    /**
     * 按节点名称关键字筛选
     * - 为空数组：不启用名称筛选
     * - 有值时：进入筛选模式，仅保留名称命中的节点
     */
    excludeProxyNames: ["日本", "🇯🇵", "JP", "Japan"],
    /**
     * 按 server 域名关键字筛选
     * - 为空数组：不启用 server 筛选
     * - 有值时：进入筛选模式，仅保留 server 命中的节点
     */
    excludeProxyServers: ["jp"],
  },
  {
    name: "🎮 Steam",
    type: "select",
    remoteRuleProviders: [
      {
        id: "steam",
        url: "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/Steam/Steam.yaml"
      },
      {
        id: "steamregioncheck",
        url: "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/Steamregioncheck/Steamregioncheck.yaml"
      },
      {
        id: "steamunlocked",
        url: "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/Steamunlocked/Steamunlocked.yaml"
      },
      {
        id: "steaminventoryhelper",
        url: "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/Steaminventoryhelper/Steaminventoryhelper.yaml"
      }
    ]
  },
  {
    name: "🪟 微软服务",
    type: "select",
    proxies: null,
    remoteRuleProviders: [
      {
        id: "microsoft",
        url: "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/Microsoft/Microsoft.yaml"
      }
    ]
  },
  {
    name: "🌍 Google",
    type: "select",
    remoteRuleProviders: [
      {
        id: "gemini",
        url: "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/Gemini/Gemini.yaml"
      },
      {
        id: "google",
        url: "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/Google/Google.yaml"
      },
      {
        id: "google_drive",
        url: "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/GoogleDrive/GoogleDrive.yaml"
      }
    ]
  },
  {
    name: "🍎 苹果服务",
    type: "select",
    proxies: ["DIRECT"],
    remoteRuleProviders: [
      {
        id: "apple",
        url: "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/Apple/Apple.yaml"
      },
      {
        id: "icloud",
        url: "https://cdn.jsdelivr.net/gh/blackmatrix7/ios_rule_script@master/rule/Clash/iCloud/iCloud.yaml"
      },
      {
        id: "appleid",
        url: "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/AppleID/AppleID.yaml"
      }
      ,
      {
        id: "apple_mail",
        url: "https://raw.githubusercontent.com/SynlenceLab/SynlenceRule/main/Rules/Clash/AppleMail/AppleMail.yaml"
      }
    ]
  }
];

// 5) 需要前置的规则 (Prepend Rules)
const prependRule = [
  `DOMAIN-SUFFIX,chatgpt.site,${currentSelectName}`,
  "PROCESS-NAME,qbittorrent.exe,DIRECT",
  `DOMAIN-SUFFIX,l2d.su,${currentSelectName}`,
  "DOMAIN-KEYWORD,ghproxy,DIRECT",
  "DOMAIN-KEYWORD,gh-proxy,DIRECT",
  "DST-PORT,25565,DIRECT",
  "DOMAIN-SUFFIX,crxsoso.com,DIRECT",
  "DOMAIN-SUFFIX,feishu.cn,DIRECT",
  "DOMAIN-SUFFIX,deepseek.com,DIRECT",
  "PROCESS-NAME,AweSun,DIRECT",
  "DOMAIN-SUFFIX,linuxdo.org,DIRECT",
  "PROCESS-NAME,网易有道翻译,DIRECT",
  "PROCESS-NAME,Bluebook,DIRECT",
  "DOMAIN-SUFFIX,hf-mirror.com,DIRECT",
  "DOMAIN-SUFFIX,itongzhuo.com,DIRECT",
  "DOMAIN-SUFFIX,hf.co,DIRECT",
  "DOMAIN-SUFFIX,azurpilot.com,DIRECT",
  "DOMAIN-SUFFIX,qbittorrent.github.io,DIRECT",
  "PROCESS-NAME,cloudmusic.exe,DIRECT",
  "PROCESS-NAME,dwrg.exe,DIRECT",
];

// 6) 需要追加的规则 (Append Rules, 会插在 MATCH 规则前)
const appendRule = [
  // 先用域名类规则命中直连，不提前进行目标 IP 地理定位。
  "GEOSITE,PRIVATE,DIRECT",
  "GEOSITE,CN,DIRECT",
  // LAN / RFC1918 / CGNAT 等私有地址（不为匹配这些规则额外触发 DNS）。
  "IP-CIDR,127.0.0.0/8,DIRECT,no-resolve",
  "IP-CIDR,10.0.0.0/8,DIRECT,no-resolve",
  "IP-CIDR,172.16.0.0/12,DIRECT,no-resolve",
  "IP-CIDR,192.168.0.0/16,DIRECT,no-resolve",
  "IP-CIDR,100.64.0.0/10,DIRECT,no-resolve",
  "GEOIP,LAN,DIRECT,no-resolve",
  "GEOIP,CN,DIRECT",
  // 最后才用 IP 归属地决定日本线路，避免抢在 Steam/Mozilla/Apple 规则之前。
  "GEOIP,JP,🇯🇵 Japan"
];

// 7) DNS 配置
// 使用驼峰写法，脚本会自动转为 Clash 所需的 kebab-case。
const userDNS = {
  enable: true,
  listen: ':53',
  enhancedMode: 'fake-ip',
  fakeIpRange: '198.18.0.1/16',
  // 当前 redir-host 模式下，以下 fake-ip 参数不会参与实际映射；
  // 保留它们仅用于日后切换 enhancedMode 为 fake-ip。
  fakeIpFilterMode: 'blacklist',
  preferH3: false,
  respectRules: true,
  useHosts: false,
  useSystemHosts: false,
  ipv6: true,

  fakeIpFilter: [
    '*.lan',
    '*.local',
    '*.arpa',
    'time.*.com',
    'ntp.*.com',
    '+.market.xiaomi.com',
    'localhost.ptlogin2.qq.com',
    '*.msftncsi.com',
    'www.msftconnecttest.com',
    'stun.*.*',
    'stun.*.*.*',
    '+.stun.playstation.net',
    '+.msftconnecttest.com',
    '+.msftncsi.com',
    'pc.plfjy.top'
  ],

  // 引导 DNS：使用国内明文 DNS
  defaultNameserver: [
    '119.29.29.29#DIRECT',
    '223.5.5.5#DIRECT'
  ],

  // 国内域名：使用国内 DNS
  // #DIRECT 确保 DNS 上游连接直连
  nameserverPolicy: {
    'geosite:cn': [
      'https://dns.alidns.com/dns-query#DIRECT',
      'https://doh.pub/dns-query#DIRECT',
      // '119.29.29.29#DIRECT',
      // '223.5.5.5#DIRECT'
    ]
  },

  // 默认域名：使用境外 DoH
  nameserver: [
    // 'https://dns.google/dns-query',
    // 'https://cloudflare-dns.com/dns-query',
    // 'https://dns10.quad9.net/dns-query'
    'https://8.8.8.8/dns-query',
    'https://1.1.1.1/dns-query',
    'https://9.9.9.9/dns-query'
  ],

  // 解析代理服务器的域名：仅当机场没有下发时才使用下面的备用配置
  // 机场若提供 dns.proxy-server-nameserver，则完整保留机场的设置
  proxyServerNameserver: [
    'https://dns.alidns.com/dns-query#DIRECT',
    'https://doh.pub/dns-query#DIRECT',
  ],

  // DIRECT 出站专用 DNS
  directNameserver: [
    'https://dns.alidns.com/dns-query#DIRECT',
    'https://doh.pub/dns-query#DIRECT',
    // '119.29.29.29#DIRECT',
    // '223.5.5.5#DIRECT'
  ],

  directNameserverFollowPolicy: true
};

/*
|--------------------------------------------------------------------------
| 📘 Reference
|--------------------------------------------------------------------------
|
| 用途：
| - 该脚本会保留机场下发的 proxies；
| - DNS 的 proxy-server-nameserver 优先使用机场下发的非空列表，否则使用脚本备用值；
| - 覆写机场下发的 proxy-groups / rules / rule-providers；
| - 按配置重新生成内置分组、自定义分组、远程规则提供者与最终 rules。
|
| 执行流程：
| 1) 确保配置对象基础结构存在
| 2) 注入 DNS 配置
| 3) 覆写机场下发的 proxy-groups / rules / rule-providers
| 4) 创建内置分组（当前选择 / 自动选择 / 故障转移）
| 5) 注入额外的远程规则提供者
| 6) 处理自定义分组（节点筛选 / 剔除、分组插入、规则生成）
| 7) 拼接最终规则列表
|
| 自定义分组特殊说明：
| - includeProxyNames: 按节点名称关键字筛选
| - includeProxyServers: 按 server 域名关键字筛选
| - excludeProxyNames: 按节点名称关键字剔除
| - excludeProxyServers: 按 server 域名关键字剔除
|
| - 执行顺序：先 include 筛选，再 exclude 剔除，ASCII 关键字大小写不敏感。
| - 两个 include 均为空时，默认不过滤。
| - 筛选结果为空时，普通分组回退全部节点并改为 select。
| - strictProxyFilter: true 的分组改为 select+REJECT，避免跨地区意外回退。
| - 手动指定 proxies 时，仅做去重。
| - 自动生成 proxies 的 select 分组追加 DIRECT / REJECT。
|
*/

/*
|--------------------------------------------------------------------------
| ⚙️ Core Logic
|--------------------------------------------------------------------------
*/

let proxy_group_index = 4;

/**
 * 主函数，处理 Clash 配置
 * @param {object} config - 原始 Clash 配置对象
 * @returns {object} - 修改后的 Clash 配置对象
 */
function main(config) {
  // 1) 确保基础结构存在
  ensureConfigStructure(config);

  // 2) DNS 注入
  applyDNS(config);

  // 3) 覆写机场下发的 rules / rule-providers / proxy-groups
  resetOverriddenSections(config);

  // 4) 初始化内置分组插入位置
  resetProxyGroupInsertIndex();

  // 5) 创建内置分组
  createBuiltInPolicyGroups(
    config,
    currentSelectName,
    autoSelectName,
    fallbackSelectName,
    loadBalanceName,
    customProxyGroups,
    builtInPolicyOptions
  );

  // 6) 附加的 Remote Providers
  const rulesFromExtraProviders =
    addRemoteProviders(extraRemoteRuleProviders, config);

  // 7) 自定义分组和对应规则
  const rulesFromCustomGroups =
    processCustomGroups(config, customProxyGroups);

  // 8) 最终规则拼接
  // 真正的 prepend 优先于自定义分组规则
  config["rules"] = assembleFinalRules(
    [
      ...prependRule,
      ...rulesFromExtraProviders
      ...rulesFromCustomGroups,
    ],
    appendRule,
    currentSelectName
  );

  return config;
}

/**
 * 1) 确保 config 对象具有必要的结构
 * @param {object} config
 */
function ensureConfigStructure(config) {
  config["proxies"] = config["proxies"] ?? [];
  config["proxy-groups"] = config["proxy-groups"] ?? [];
  config["rules"] = config["rules"] ?? [];
  config["rule-providers"] = config["rule-providers"] ?? {};
}

/**
 * 2) 应用 DNS 配置（驼峰自动转 kebab-case）
 * proxy-server-nameserver：机场有非空配置时优先保留，否则使用 userDNS 备用值。
 * @param {object} config
 */
function applyDNS(config) {
  if (!userDNS || typeof userDNS !== "object") return;

  // 必须在覆盖 dns 之前读取机场原始配置。
  const originalDNS = config["dns"];
  const airportDNS = originalDNS && typeof originalDNS === "object" && !Array.isArray(originalDNS)
    ? originalDNS
    : {};

  // 兼容 Clash 标准 kebab-case 和部分配置中可能出现的 camelCase。
  const airportNameserverCandidates = [
    airportDNS["proxy-server-nameserver"],
    airportDNS.proxyServerNameserver
  ];
  const airportProxyServerNameserver = airportNameserverCandidates.find(
    value => Array.isArray(value) && value.length > 0
  );

  const dns = deepConvertKeysToKebabCase(userDNS);
  if (airportProxyServerNameserver) {
    // 不合并、不追加自己的备用 DNS，完整沿用机场下发的优先顺序。
    dns["proxy-server-nameserver"] = airportProxyServerNameserver.slice();
  }

  config["dns"] = dns;
}

/**
 * 3) 覆写机场下发的规则和策略组
 * @param {object} config
 */
function resetOverriddenSections(config) {
  config["proxy-groups"] = [];
  config["rules"] = [];
  config["rule-providers"] = {};
}

/**
 * 4) 重置自定义分组插入位置
 */
function resetProxyGroupInsertIndex() {
  proxy_group_index = 4;
}

/**
 * 5) 创建内置分组
 */
function createBuiltInPolicyGroups(
  config,
  currentSelectName,
  autoSelectName,
  fallbackSelectName,
  loadBalanceName,
  customProxyGroups,
  builtInPolicyOptions
) {
  const proxyNames = getAllProxyNames(config);
  const customGroupNames = (customProxyGroups ?? [])
    .map(group => group && group.name)
    .filter(Boolean);

  // 当前选择
  const currentGroupOptions = uniqueItems([
    autoSelectName,
    fallbackSelectName,
    loadBalanceName,
    ...customGroupNames,
    ...proxyNames,
    ...getDefaultSelectExtras()
  ]);

  const currentGroup = {
    name: currentSelectName,
    type: "select",
    proxies: currentGroupOptions
  };

  // 自动选择
  const autoGroup = {
    name: autoSelectName,
    type: "url-test",
    url: builtInPolicyOptions.url,
    interval: builtInPolicyOptions.interval,
    tolerance: builtInPolicyOptions.tolerance,
    proxies: proxyNames.slice()
  };

  // 故障转移
  const fallbackGroup = {
    name: fallbackSelectName,
    type: "fallback",
    url: builtInPolicyOptions.url,
    interval: builtInPolicyOptions.interval,
    proxies: proxyNames.slice()
  };

  // 负载均衡
  const loadBalanceGroup = {
    name: loadBalanceName,
    type: "load-balance",
    url: builtInPolicyOptions.url,
    interval: builtInPolicyOptions.interval,
    strategy: builtInPolicyOptions.loadBalanceStrategy,
    proxies: proxyNames.slice()
  };

  config["proxy-groups"].push(
    currentGroup,
    autoGroup,
    fallbackGroup,
    loadBalanceGroup
  );
}

/**
 * 6) 处理自定义分组并返回生成的规则
 * @param {object} config
 * @param {object[]} customProxyGroups
 * @returns {string[]}
 */
function processCustomGroups(config, customProxyGroups) {
  const generatedRules = [];

  // 原始代理对象快照
  const allProxyObjects = Array.isArray(config["proxies"])
    ? config["proxies"].slice()
    : [];

  for (let gi = 0; gi < customProxyGroups.length; gi++) {
    const originalGroup = customProxyGroups[gi];
    if (!originalGroup || !originalGroup.name) continue;

    const normalizedGroup =
      normalizeCustomProxyGroup(originalGroup);

    const outputGroup =
      buildOutputProxyGroup(normalizedGroup, allProxyObjects);

    // 插入策略组
    config["proxy-groups"].splice(
      proxy_group_index,
      0,
      outputGroup
    );
    proxy_group_index++;

    // 本地规则
    generatedRules.push(
      ...buildRulesFromLocalRules(normalizedGroup)
    );

    // 远程规则
    generatedRules.push(
      ...buildRulesFromRemoteProviders(normalizedGroup, config)
    );
  }

  return generatedRules;
}

/**
 * 7) 拼接最终规则
 * @param {string[]} prependRules
 * @param {string[]} appendRules
 * @param {string} currentSelectName
 * @returns {string[]}
 */
function assembleFinalRules(
  prependRules,
  appendRules,
  currentSelectName
) {
  const finalRules = [];

  if (Array.isArray(prependRules) && prependRules.length > 0) {
    finalRules.push(...prependRules);
  }

  if (Array.isArray(appendRules) && appendRules.length > 0) {
    finalRules.push(...appendRules);
  }

  finalRules.push(`MATCH,${currentSelectName}`);

  return finalRules;
}

/**
 * 规范化自定义分组配置
 * @param {object} group
 * @returns {object}
 */
function normalizeCustomProxyGroup(group) {
  const normalizedGroup = { ...group };

  normalizedGroup.type = normalizedGroup.type ?? "select";

  return normalizedGroup;
}

/**
 * 根据分组配置构建 Clash 策略组
 * @param {object} group
 * @param {object[]} allProxyObjects
 * @returns {object}
 */
function buildOutputProxyGroup(group, allProxyObjects) {
  const outputGroup = { ...group };

  // 删除仅供脚本使用的字段
  delete outputGroup.rules;
  delete outputGroup.remoteRuleProviders;
  delete outputGroup.excludeProxyNames;
  delete outputGroup.excludeProxyServers;
  delete outputGroup.includeProxyNames;
  delete outputGroup.includeProxyServers;
  delete outputGroup.strictProxyFilter;

  if (outputGroup.proxies == null) {
    const filteredProxyNames =
      filterProxyNamesByGroupRules(group, allProxyObjects);

    // 严格筛选地区组在没有合格节点时拒绝连接，避免悄悄跨区回退。
    // 其余分组保持原有行为：回退全部真实节点。
    if (filteredProxyNames.length === 0) {
      outputGroup.type = "select";
      outputGroup.proxies = group.strictProxyFilter
        ? ["REJECT"]
        : buildGroupProxiesByType(
          outputGroup.type,
          getProxyNamesFromProxyObjects(allProxyObjects)
        );
    } else {
      outputGroup.proxies = buildGroupProxiesByType(
        group.type,
        filteredProxyNames
      );
    }
  } else {
    // 手动指定的 proxies 只进行去重
    outputGroup.proxies = uniqueItems(outputGroup.proxies);
  }

  return outputGroup;
}

/**
 * 从原始代理对象提取节点名称
 * @param {object[]} proxyObjects
 * @returns {string[]}
 */
function getProxyNamesFromProxyObjects(proxyObjects) {
  const names = [];

  if (!Array.isArray(proxyObjects)) {
    return names;
  }

  for (let i = 0; i < proxyObjects.length; i++) {
    const proxy = proxyObjects[i];

    if (proxy && proxy.name) {
      names.push(proxy.name);
    }
  }

  return uniqueItems(names);
}

/**
 * 根据分组类型构造代理列表
 * @param {string} groupType
 * @param {string[]} filteredProxyNames
 * @returns {string[]}
 */
function buildGroupProxiesByType(
  groupType,
  filteredProxyNames
) {
  // 仅 select 分组附加 DIRECT / REJECT
  if (groupType === "select") {
    return uniqueItems([
      ...filteredProxyNames,
      ...getDefaultSelectExtras()
    ]);
  }

  return uniqueItems(filteredProxyNames);
}

/**
 * 获取 select 分组附加选项
 * @returns {string[]}
 */
function getDefaultSelectExtras() {
  return ["DIRECT", "REJECT"];
}

/**
 * 根据本地 rules 生成规则列表
 * @param {object} group
 * @returns {string[]}
 */
function buildRulesFromLocalRules(group) {
  const generatedRules = [];

  if (!Array.isArray(group.rules)) {
    return generatedRules;
  }

  for (let ri = 0; ri < group.rules.length; ri++) {
    const rule = group.rules[ri];

    generatedRules.push(`${rule},${group.name}`);
  }

  return generatedRules;
}

/**
 * 根据远程规则提供者生成规则
 * @param {object} group
 * @param {object} config
 * @returns {string[]}
 */
function buildRulesFromRemoteProviders(group, config) {
  const generatedRules = [];

  if (!Array.isArray(group.remoteRuleProviders)) {
    return generatedRules;
  }

  for (
    let rpi = 0;
    rpi < group.remoteRuleProviders.length;
    rpi++
  ) {
    const provider = group.remoteRuleProviders[rpi];

    const remoteRule = addRemoteProvider(
      {
        ...provider,
        target:
          provider && provider.target != null
            ? provider.target
            : group.name
      },
      config
    );

    if (remoteRule) {
      generatedRules.push(remoteRule);
    }
  }

  return generatedRules;
}

/**
 * 添加远程规则提供者
 * @param {object} rp
 * @param {object} config
 * @returns {string | null}
 */
function addRemoteProvider(rp, config) {
  if (!rp || !rp.id || !rp.url || !rp.target) {
    return null;
  }

  config["rule-providers"][rp.id] = {
    type: "http",
    behavior: rp.behavior ?? "classical",
    url: rp.url,
    path: rp.path ?? `./rules/${rp.id}.yaml`,
    interval: rp.interval ?? 86400
  };

  return `RULE-SET,${rp.id},${rp.target}`;
}

/**
 * 批量添加远程规则提供者
 * @param {object[]} providers
 * @param {object} config
 * @returns {string[]}
 */
function addRemoteProviders(providers, config) {
  const generatedRules = [];

  for (let i = 0; i < providers.length; i++) {
    const rp = providers[i];

    const rule = addRemoteProvider(rp, config);

    if (rule) {
      generatedRules.push(rule);
    }
  }

  return generatedRules;
}

/**
 * 获取所有节点名称
 * @param {object} config
 * @returns {string[]}
 */
function getAllProxyNames(config) {
  const names = [];

  for (let i = 0; i < config["proxies"].length; i++) {
    const proxyName =
      config["proxies"][i] && config["proxies"][i].name
        ? config["proxies"][i].name
        : null;

    if (proxyName) {
      names.push(proxyName);
    }
  }

  return uniqueItems(names);
}

/**
 * 根据分组规则筛选代理节点
 * @param {object} group
 * @param {object[]} proxyObjects
 * @returns {string[]}
 */
function filterProxyNamesByGroupRules(group, proxyObjects) {
  const includeNameKeywords =
    Array.isArray(group.includeProxyNames)
      ? group.includeProxyNames
      : [];

  const includeServerKeywords =
    Array.isArray(group.includeProxyServers)
      ? group.includeProxyServers
      : [];

  const excludeNameKeywords =
    Array.isArray(group.excludeProxyNames)
      ? group.excludeProxyNames
      : [];

  const excludeServerKeywords =
    Array.isArray(group.excludeProxyServers)
      ? group.excludeProxyServers
      : [];

  // 有任意 include 数组非空时启用筛选
  const hasIncludeRules =
    includeNameKeywords.length > 0 ||
    includeServerKeywords.length > 0;

  const result = [];

  for (let i = 0; i < proxyObjects.length; i++) {
    const proxy = proxyObjects[i];
    if (!proxy) continue;

    const proxyName =
      proxy.name ? String(proxy.name) : "";

    const proxyServer =
      proxy.server ? String(proxy.server) : "";

    let included = !hasIncludeRules;

    if (hasIncludeRules) {
      // 名称匹配
      if (matchesAnyKeyword(
        proxyName,
        includeNameKeywords
      )) {
        included = true;
      }

      // 服务器地址匹配
      if (
        !included &&
        matchesAnyKeyword(
          proxyServer,
          includeServerKeywords
        )
      ) {
        included = true;
      }
    }

    if (!included) {
      continue;
    }

    // 排除名称匹配项
    if (matchesAnyKeyword(
      proxyName,
      excludeNameKeywords
    )) {
      continue;
    }

    // 排除服务器地址匹配项
    if (matchesAnyKeyword(
      proxyServer,
      excludeServerKeywords
    )) {
      continue;
    }

    if (proxyName) {
      result.push(proxyName);
    }
  }

  return uniqueItems(result);
}

/**
 * 判断是否命中任意关键字
 * @param {string} text
 * @param {string[]} keywords
 * @returns {boolean}
 */
function matchesAnyKeyword(text, keywords) {
  if (
    !Array.isArray(keywords) ||
    keywords.length === 0
  ) {
    return false;
  }

  // 节点名/server 的 ASCII 关键字按大小写不敏感匹配。
  const sourceText =
    text == null ? "" : String(text).toLowerCase();

  for (let i = 0; i < keywords.length; i++) {
    const keyword = keywords[i];

    if (keyword == null || keyword === "") {
      continue;
    }

    if (
      sourceText.includes(String(keyword).toLowerCase())
    ) {
      return true;
    }
  }

  return false;
}

/**
 * 数组去重并过滤空值
 * @param {Array} arr
 * @returns {Array}
 */
function uniqueItems(arr) {
  const out = [];
  const seen = new Set();

  if (!Array.isArray(arr)) {
    return out;
  }

  for (let i = 0; i < arr.length; i++) {
    const item = arr[i];

    if (item == null || item === "") {
      continue;
    }

    if (!seen.has(item)) {
      seen.add(item);
      out.push(item);
    }
  }

  return out;
}

/**
 * 深度转换 camelCase -> kebab-case
 * @param {any} value
 * @returns {any}
 */
function deepConvertKeysToKebabCase(value) {
  if (Array.isArray(value)) {
    return value.map(
      item => deepConvertKeysToKebabCase(item)
    );
  }

  if (value && typeof value === "object") {
    const out = {};
    const keys = Object.keys(value);

    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];

      out[camelToKebabCase(key)] =
        deepConvertKeysToKebabCase(value[key]);
    }

    return out;
  }

  return value;
}

/**
 * camelCase -> kebab-case
 * @param {string} str
 * @returns {string}
 */
function camelToKebabCase(str) {
  return String(str)
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .toLowerCase();
}
