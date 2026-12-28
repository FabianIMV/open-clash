export declare const memory: WebAssembly.Memory;
export declare function ce_version(): number;
export declare function ce_out_ptr(): number;
export declare function ce_create(cfgA: number, cfgB: number): number;
export declare function ce_destroy(handle: number): void;
export declare function ce_snapshot(handle: number): number;
export declare function ce_step(handle: number, p1Bits: number, p2Bits: number): number;
export declare function ce_set_hp(handle: number, hp: number): void;
export declare function ce_set_dummy(handle: number, dummy: number): void;
