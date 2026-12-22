import * as PduUtils from '../pdu_utils.js';
import { HakoCanHead } from './pdu_jstype_HakoCanHead.js';


/**
 * Deserializes a binary PDU into a HakoCanHead object.
 * @param {ArrayBuffer} binary_data
 * @returns { HakoCanHead }
 */
export function pduToJs_HakoCanHead(binary_data) {
    const js_obj = new HakoCanHead();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_HakoCanHead(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_HakoCanHead(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: channel, type: uint32 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 0, 4);
        js_obj.channel = PduUtils.binToValue("uint32", bin);
    }
    
    // member: ide, type: uint32 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 4, 4);
        js_obj.ide = PduUtils.binToValue("uint32", bin);
    }
    
    // member: rtr, type: uint32 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 8, 4);
        js_obj.rtr = PduUtils.binToValue("uint32", bin);
    }
    
    // member: dlc, type: uint32 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 12, 4);
        js_obj.dlc = PduUtils.binToValue("uint32", bin);
    }
    
    // member: canid, type: uint32 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 16, 4);
        js_obj.canid = PduUtils.binToValue("uint32", bin);
    }
    
    return js_obj;
}

/**
 * Serializes a HakoCanHead object into a binary PDU.
 * @param { HakoCanHead } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_HakoCanHead(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_HakoCanHead(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 24);
}

export function binary_write_recursive_HakoCanHead(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: channel, type: uint32 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint32", js_obj.channel, 4);
        allocator.add(bin, parent_off + 0);
    }
    
    // member: ide, type: uint32 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint32", js_obj.ide, 4);
        allocator.add(bin, parent_off + 4);
    }
    
    // member: rtr, type: uint32 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint32", js_obj.rtr, 4);
        allocator.add(bin, parent_off + 8);
    }
    
    // member: dlc, type: uint32 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint32", js_obj.dlc, 4);
        allocator.add(bin, parent_off + 12);
    }
    
    // member: canid, type: uint32 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint32", js_obj.canid, 4);
        allocator.add(bin, parent_off + 16);
    }
    
}
