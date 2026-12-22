import * as PduUtils from '../pdu_utils.js';
import { MultiArrayDimension } from './pdu_jstype_MultiArrayDimension.js';


/**
 * Deserializes a binary PDU into a MultiArrayDimension object.
 * @param {ArrayBuffer} binary_data
 * @returns { MultiArrayDimension }
 */
export function pduToJs_MultiArrayDimension(binary_data) {
    const js_obj = new MultiArrayDimension();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_MultiArrayDimension(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_MultiArrayDimension(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: label, type: string (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 0, 128);
        js_obj.label = PduUtils.binToValue("string", bin);
    }
    
    // member: size, type: uint32 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 128, 4);
        js_obj.size = PduUtils.binToValue("uint32", bin);
    }
    
    // member: stride, type: uint32 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 132, 4);
        js_obj.stride = PduUtils.binToValue("uint32", bin);
    }
    
    return js_obj;
}

/**
 * Serializes a MultiArrayDimension object into a binary PDU.
 * @param { MultiArrayDimension } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_MultiArrayDimension(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_MultiArrayDimension(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 136);
}

export function binary_write_recursive_MultiArrayDimension(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: label, type: string (primitive)

    
    {
        const bin = PduUtils.typeToBin("string", js_obj.label, 128);
        allocator.add(bin, parent_off + 0);
    }
    
    // member: size, type: uint32 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint32", js_obj.size, 4);
        allocator.add(bin, parent_off + 128);
    }
    
    // member: stride, type: uint32 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint32", js_obj.stride, 4);
        allocator.add(bin, parent_off + 132);
    }
    
}
