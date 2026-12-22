import * as PduUtils from '../pdu_utils.js';
import { LogicalTime } from './pdu_jstype_LogicalTime.js';


/**
 * Deserializes a binary PDU into a LogicalTime object.
 * @param {ArrayBuffer} binary_data
 * @returns { LogicalTime }
 */
export function pduToJs_LogicalTime(binary_data) {
    const js_obj = new LogicalTime();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_LogicalTime(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_LogicalTime(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: generation, type: uint64 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 0, 8);
        js_obj.generation = PduUtils.binToValue("uint64", bin);
    }
    
    // member: offset_tick, type: uint64 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 8, 8);
        js_obj.offset_tick = PduUtils.binToValue("uint64", bin);
    }
    
    return js_obj;
}

/**
 * Serializes a LogicalTime object into a binary PDU.
 * @param { LogicalTime } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_LogicalTime(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_LogicalTime(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 16);
}

export function binary_write_recursive_LogicalTime(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: generation, type: uint64 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint64", js_obj.generation, 8);
        allocator.add(bin, parent_off + 0);
    }
    
    // member: offset_tick, type: uint64 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint64", js_obj.offset_tick, 8);
        allocator.add(bin, parent_off + 8);
    }
    
}
