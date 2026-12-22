import * as PduUtils from '../pdu_utils.js';
import { Char } from './pdu_jstype_Char.js';


/**
 * Deserializes a binary PDU into a Char object.
 * @param {ArrayBuffer} binary_data
 * @returns { Char }
 */
export function pduToJs_Char(binary_data) {
    const js_obj = new Char();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_Char(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_Char(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: data, type: char (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 0, 1);
        js_obj.data = PduUtils.binToValue("char", bin);
    }
    
    return js_obj;
}

/**
 * Serializes a Char object into a binary PDU.
 * @param { Char } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_Char(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_Char(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 8);
}

export function binary_write_recursive_Char(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: data, type: char (primitive)

    
    {
        const bin = PduUtils.typeToBin("char", js_obj.data, 1);
        allocator.add(bin, parent_off + 0);
    }
    
}
