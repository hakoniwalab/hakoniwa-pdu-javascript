import * as PduUtils from '../pdu_utils.js';
import { UInt16 } from './pdu_jstype_UInt16.js';


/**
 * Deserializes a binary PDU into a UInt16 object.
 * @param {ArrayBuffer} binary_data
 * @returns { UInt16 }
 */
export function pduToJs_UInt16(binary_data) {
    const js_obj = new UInt16();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_UInt16(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_UInt16(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: data, type: uint16 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 0, 2);
        js_obj.data = PduUtils.binToValue("uint16", bin);
    }
    
    return js_obj;
}

/**
 * Serializes a UInt16 object into a binary PDU.
 * @param { UInt16 } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_UInt16(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_UInt16(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 8);
}

export function binary_write_recursive_UInt16(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: data, type: uint16 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint16", js_obj.data, 2);
        allocator.add(bin, parent_off + 0);
    }
    
}
