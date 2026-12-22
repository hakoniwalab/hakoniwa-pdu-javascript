import * as PduUtils from '../pdu_utils.js';
import { HakoSystemTime } from './pdu_jstype_HakoSystemTime.js';


/**
 * Deserializes a binary PDU into a HakoSystemTime object.
 * @param {ArrayBuffer} binary_data
 * @returns { HakoSystemTime }
 */
export function pduToJs_HakoSystemTime(binary_data) {
    const js_obj = new HakoSystemTime();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_HakoSystemTime(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_HakoSystemTime(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: time_unix_usec, type: uint64 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 0, 8);
        js_obj.time_unix_usec = PduUtils.binToValue("uint64", bin);
    }
    
    // member: time_boot_ms, type: uint64 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 8, 8);
        js_obj.time_boot_ms = PduUtils.binToValue("uint64", bin);
    }
    
    return js_obj;
}

/**
 * Serializes a HakoSystemTime object into a binary PDU.
 * @param { HakoSystemTime } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_HakoSystemTime(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_HakoSystemTime(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 16);
}

export function binary_write_recursive_HakoSystemTime(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: time_unix_usec, type: uint64 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint64", js_obj.time_unix_usec, 8);
        allocator.add(bin, parent_off + 0);
    }
    
    // member: time_boot_ms, type: uint64 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint64", js_obj.time_boot_ms, 8);
        allocator.add(bin, parent_off + 8);
    }
    
}
