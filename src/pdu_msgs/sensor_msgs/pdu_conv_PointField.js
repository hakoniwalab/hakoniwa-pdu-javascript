import * as PduUtils from '../pdu_utils.js';
import { PointField } from './pdu_jstype_PointField.js';


/**
 * Deserializes a binary PDU into a PointField object.
 * @param {ArrayBuffer} binary_data
 * @returns { PointField }
 */
export function pduToJs_PointField(binary_data) {
    const js_obj = new PointField();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_PointField(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_PointField(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: name, type: string (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 0, 128);
        js_obj.name = PduUtils.binToValue("string", bin);
    }
    
    // member: offset, type: uint32 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 128, 4);
        js_obj.offset = PduUtils.binToValue("uint32", bin);
    }
    
    // member: datatype, type: uint8 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 132, 1);
        js_obj.datatype = PduUtils.binToValue("uint8", bin);
    }
    
    // member: count, type: uint32 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 136, 4);
        js_obj.count = PduUtils.binToValue("uint32", bin);
    }
    
    return js_obj;
}

/**
 * Serializes a PointField object into a binary PDU.
 * @param { PointField } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_PointField(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_PointField(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 144);
}

export function binary_write_recursive_PointField(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: name, type: string (primitive)

    
    {
        const bin = PduUtils.typeToBin("string", js_obj.name, 128);
        allocator.add(bin, parent_off + 0);
    }
    
    // member: offset, type: uint32 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint32", js_obj.offset, 4);
        allocator.add(bin, parent_off + 128);
    }
    
    // member: datatype, type: uint8 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint8", js_obj.datatype, 1);
        allocator.add(bin, parent_off + 132);
    }
    
    // member: count, type: uint32 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint32", js_obj.count, 4);
        allocator.add(bin, parent_off + 136);
    }
    
}
