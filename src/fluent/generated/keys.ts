import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: 'b032fb6f3ac84ff490910df8f859e9cd'
                    }
                    br0: {
                        table: 'sys_script'
                        id: '8132484be05f47d5ad72d22893177f28'
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: 'b88e76b13c7e42189c91664001689e50'
                    }
                    'lodash.snakecase@4.1.1/index.js': {
                        table: 'sys_module'
                        id: '256488a209bb443f9592bc7fe5b23db8'
                    }
                    'lodash.snakecase@4.1.1/package.json': {
                        table: 'sys_module'
                        id: '5250953b4c524827ada7885a44fdf5cc'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'b5253ce05c1b42798af03eae112db8fe'
                    }
                    src_server_script_ts: {
                        table: 'sys_module'
                        id: '0e42f1c0504e4ecf9aefd3e782b7d697'
                    }
                }
            }
        }
    }
}
