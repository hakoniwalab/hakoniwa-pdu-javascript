import * as PduUtils from '../pdu_utils.js';
import { RegionOfInterest } from './pdu_jstype_RegionOfInterest.js';


/**
 * Deserializes a binary PDU into a RegionOfInterest object.
 * @param {ArrayBuffer} binary_data
 * @returns { RegionOfInterest }
 */
export function pduToJs_RegionOfInterest(binary_data) {
    const js_obj = new RegionOfInterest();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_RegionOfInterest(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_RegionOfInterest(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: x_offset, type: uint32 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 0, 4);
        js_obj.x_offset = PduUtils.binToValue("uint32", bin);
    }
    
    // member: y_offset, type: uint32 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 4, 4);
        js_obj.y_offset = PduUtils.binToValue("uint32", bin);
    }
    
    // member: height, type: uint32 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 8, 4);
        js_obj.height = PduUtils.binToValue("uint32", bin);
    }
    
    // member: width, type: uint32 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 12, 4);
        js_obj.width = PduUtils.binToValue("uint32", bin);
    }
    
    // member: do_rectify, type: bool (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 16, 4);
        js_obj.do_rectify = PduUtils.binToValue("bool", bin);
    }
    
    return js_obj;
}

/**
 * Serializes a RegionOfInterest object into a binary PDU.
 * @param { RegionOfInterest } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_RegionOfInterest(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_RegionOfInterest(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 24);
}

export function binary_write_recursive_RegionOfInterest(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: x_offset, type: uint32 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint32", js_obj.x_offset, 4);
        allocator.add(bin, parent_off + 0);
    }
    
    // member: y_offset, type: uint32 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint32", js_obj.y_offset, 4);
        allocator.add(bin, parent_off + 4);
    }
    
    // member: height, type: uint32 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint32", js_obj.height, 4);
        allocator.add(bin, parent_off + 8);
    }
    
    // member: width, type: uint32 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint32", js_obj.width, 4);
        allocator.add(bin, parent_off + 12);
    }
    
    // member: do_rectify, type: bool (primitive)

    
    {
        const bin = PduUtils.typeToBin("bool", js_obj.do_rectify, 4);
        allocator.add(bin, parent_off + 16);
    }
    
}
