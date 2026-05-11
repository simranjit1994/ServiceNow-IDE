import "@servicenow/sdk/global";

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                        "cs0": {
                            "table": "sys_script_client",
                            "id": "47891ae0cd9041f2ace425887c7ac67d"
                        },
                        "src_server_script_ts": {
                            "table": "sys_module",
                            "id": "4caac5e1ffba44c7ade7018806909902"
                        },
                        "br0": {
                            "table": "sys_script",
                            "id": "14490e11e18a4014a266e609f3133561"
                        },
                        "package_json": {
                            "table": "sys_module",
                            "id": "988c1b4cd7d747e5a28a64bb7ff48d37"
                        }
                    };
                composite: [
                        {
                            "table": "sys_module",
                            "id": "d95c1697c7c344ffa578a89663e9c939",
                            "key": {
                                "module": "lodash.snakecase@4.1.1",
                                "file": "index.js"
                            }
                        },
                        {
                            "table": "sys_module",
                            "id": "10ace4a1a090414ab90c2fe66c492bc8",
                            "key": {
                                "module": "lodash.snakecase@4.1.1",
                                "file": "cyclonedx/bom.json"
                            }
                        },
                        {
                            "table": "sys_module",
                            "id": "4f881002c5c040d682b06a07bb9fe97b",
                            "key": {
                                "module": "lodash.snakecase@4.1.1",
                                "file": "package.json"
                            }
                        }
                    ];
            }
        }
    }
}
