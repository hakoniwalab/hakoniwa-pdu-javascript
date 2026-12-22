import * as PduUtils from '../pdu_utils.js';
import { SystemControlResponsePacket } from './pdu_jstype_SystemControlResponsePacket.js';
import { ServiceResponseHeader } from './pdu_jstype_ServiceResponseHeader.js';
import { binary_read_recursive_ServiceResponseHeader, binary_write_recursive_ServiceResponseHeader } from './pdu_conv_ServiceResponseHeader.js';
import { SystemControlResponse } from './pdu_jstype_SystemControlResponse.js';
import { binary_read_recursive_SystemControlResponse, binary_write_recursive_SystemControlResponse } from './pdu_conv_SystemControlResponse.js';


/**
 * Deserializes a binary PDU into a SystemControlResponsePacket object.
 * @param {ArrayBuffer} binary_data
 * @returns { SystemControlResponsePacket }
 */
export function pduToJs_SystemControlResponsePacket(binary_data) {
    const js_obj = new SystemControlResponsePacket();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_SystemControlResponsePacket(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_SystemControlResponsePacket(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: header, type: ServiceResponseHeader (struct)

    {
        const tmp_obj = new ServiceResponseHeader();
        binary_read_recursive_ServiceResponseHeader(meta, binary_data, tmp_obj, base_off + 0);
        js_obj.header = tmp_obj;
    }
    
    // member: body, type: SystemControlResponse (struct)

    {
        const tmp_obj = new SystemControlResponse();
        binary_read_recursive_SystemControlResponse(meta, binary_data, tmp_obj, base_off + 268);
        js_obj.body = tmp_obj;
    }
    
    return js_obj;
}

/**
 * Serializes a SystemControlResponsePacket object into a binary PDU.
 * @param { SystemControlResponsePacket } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_SystemControlResponsePacket(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_SystemControlResponsePacket(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 400);
}

export function binary_write_recursive_SystemControlResponsePacket(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: header, type: ServiceResponseHeader (struct)

    {
        binary_write_recursive_ServiceResponseHeader(parent_off + 0, bw_container, allocator, js_obj.header);
    }
    
    // member: body, type: SystemControlResponse (struct)

    {
        binary_write_recursive_SystemControlResponse(parent_off + 268, bw_container, allocator, js_obj.body);
    }
    
}
