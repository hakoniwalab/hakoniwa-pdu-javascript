import * as PduUtils from '../pdu_utils.js';
import { Int64 } from './pdu_jstype_Int64.js';


/**
 * Deserializes a binary PDU into a Int64 object.
 * @param {ArrayBuffer} binary_data
 * @returns { Int64 }
 */
export function pduToJs_Int64(binary_data) {
    const js_obj = new Int64();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_Int64(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_Int64(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: data, type: int64 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 0, 8);
        js_obj.data = PduUtils.binToValue("int64", bin);
    }
    
    return js_obj;
}

/**
 * Serializes a Int64 object into a binary PDU.
 * @param { Int64 } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_Int64(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_Int64(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 8);
}

export function binary_write_recursive_Int64(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: data, type: int64 (primitive)

    
    {
        const bin = PduUtils.typeToBin("int64", js_obj.data, 8);
        allocator.add(bin, parent_off + 0);
    }
    
}
