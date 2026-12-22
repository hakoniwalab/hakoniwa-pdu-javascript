import * as PduUtils from '../pdu_utils.js';
import { FibonacciGoal } from './pdu_jstype_FibonacciGoal.js';


/**
 * Deserializes a binary PDU into a FibonacciGoal object.
 * @param {ArrayBuffer} binary_data
 * @returns { FibonacciGoal }
 */
export function pduToJs_FibonacciGoal(binary_data) {
    const js_obj = new FibonacciGoal();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_FibonacciGoal(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_FibonacciGoal(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: order, type: int32 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 0, 4);
        js_obj.order = PduUtils.binToValue("int32", bin);
    }
    
    return js_obj;
}

/**
 * Serializes a FibonacciGoal object into a binary PDU.
 * @param { FibonacciGoal } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_FibonacciGoal(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_FibonacciGoal(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 8);
}

export function binary_write_recursive_FibonacciGoal(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: order, type: int32 (primitive)

    
    {
        const bin = PduUtils.typeToBin("int32", js_obj.order, 4);
        allocator.add(bin, parent_off + 0);
    }
    
}
