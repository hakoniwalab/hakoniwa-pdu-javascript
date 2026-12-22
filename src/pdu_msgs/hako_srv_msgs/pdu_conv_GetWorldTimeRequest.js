import * as PduUtils from '../pdu_utils.js';
import { GetWorldTimeRequest } from './pdu_jstype_GetWorldTimeRequest.js';


/**
 * Deserializes a binary PDU into a GetWorldTimeRequest object.
 * @param {ArrayBuffer} binary_data
 * @returns { GetWorldTimeRequest }
 */
export function pduToJs_GetWorldTimeRequest(binary_data) {
    const js_obj = new GetWorldTimeRequest();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_GetWorldTimeRequest(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_GetWorldTimeRequest(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: session_id, type: uint64 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 0, 8);
        js_obj.session_id = PduUtils.binToValue("uint64", bin);
    }
    
    return js_obj;
}

/**
 * Serializes a GetWorldTimeRequest object into a binary PDU.
 * @param { GetWorldTimeRequest } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_GetWorldTimeRequest(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_GetWorldTimeRequest(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 8);
}

export function binary_write_recursive_GetWorldTimeRequest(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: session_id, type: uint64 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint64", js_obj.session_id, 8);
        allocator.add(bin, parent_off + 0);
    }
    
}
