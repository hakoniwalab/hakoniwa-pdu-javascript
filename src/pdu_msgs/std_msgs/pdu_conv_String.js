import * as PduUtils from '../pdu_utils.js';
import { String } from './pdu_jstype_String.js';


/**
 * Deserializes a binary PDU into a String object.
 * @param {ArrayBuffer} binary_data
 * @returns { String }
 */
export function pduToJs_String(binary_data) {
    const js_obj = new String();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_String(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_String(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: data, type: string (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 0, 128);
        js_obj.data = PduUtils.binToValue("string", bin);
    }
    
    return js_obj;
}

/**
 * Serializes a String object into a binary PDU.
 * @param { String } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_String(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_String(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 128);
}

export function binary_write_recursive_String(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: data, type: string (primitive)

    
    {
        const bin = PduUtils.typeToBin("string", js_obj.data, 128);
        allocator.add(bin, parent_off + 0);
    }
    
}
