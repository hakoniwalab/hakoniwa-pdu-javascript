import * as PduUtils from '../pdu_utils.js';
import { GetEventResponse } from './pdu_jstype_GetEventResponse.js';


/**
 * Deserializes a binary PDU into a GetEventResponse object.
 * @param {ArrayBuffer} binary_data
 * @returns { GetEventResponse }
 */
export function pduToJs_GetEventResponse(binary_data) {
    const js_obj = new GetEventResponse();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_GetEventResponse(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_GetEventResponse(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: event_code, type: uint32 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 0, 4);
        js_obj.event_code = PduUtils.binToValue("uint32", bin);
    }
    
    return js_obj;
}

/**
 * Serializes a GetEventResponse object into a binary PDU.
 * @param { GetEventResponse } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_GetEventResponse(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_GetEventResponse(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 8);
}

export function binary_write_recursive_GetEventResponse(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: event_code, type: uint32 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint32", js_obj.event_code, 4);
        allocator.add(bin, parent_off + 0);
    }
    
}
