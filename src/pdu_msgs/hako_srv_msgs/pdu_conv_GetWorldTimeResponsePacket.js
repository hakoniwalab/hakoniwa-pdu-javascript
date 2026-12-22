import * as PduUtils from '../pdu_utils.js';
import { GetWorldTimeResponsePacket } from './pdu_jstype_GetWorldTimeResponsePacket.js';
import { ServiceResponseHeader } from './pdu_jstype_ServiceResponseHeader.js';
import { binary_read_recursive_ServiceResponseHeader, binary_write_recursive_ServiceResponseHeader } from './pdu_conv_ServiceResponseHeader.js';
import { GetWorldTimeResponse } from './pdu_jstype_GetWorldTimeResponse.js';
import { binary_read_recursive_GetWorldTimeResponse, binary_write_recursive_GetWorldTimeResponse } from './pdu_conv_GetWorldTimeResponse.js';


/**
 * Deserializes a binary PDU into a GetWorldTimeResponsePacket object.
 * @param {ArrayBuffer} binary_data
 * @returns { GetWorldTimeResponsePacket }
 */
export function pduToJs_GetWorldTimeResponsePacket(binary_data) {
    const js_obj = new GetWorldTimeResponsePacket();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_GetWorldTimeResponsePacket(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_GetWorldTimeResponsePacket(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: header, type: ServiceResponseHeader (struct)

    {
        const tmp_obj = new ServiceResponseHeader();
        binary_read_recursive_ServiceResponseHeader(meta, binary_data, tmp_obj, base_off + 0);
        js_obj.header = tmp_obj;
    }
    
    // member: body, type: GetWorldTimeResponse (struct)

    {
        const tmp_obj = new GetWorldTimeResponse();
        binary_read_recursive_GetWorldTimeResponse(meta, binary_data, tmp_obj, base_off + 272);
        js_obj.body = tmp_obj;
    }
    
    return js_obj;
}

/**
 * Serializes a GetWorldTimeResponsePacket object into a binary PDU.
 * @param { GetWorldTimeResponsePacket } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_GetWorldTimeResponsePacket(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_GetWorldTimeResponsePacket(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 296);
}

export function binary_write_recursive_GetWorldTimeResponsePacket(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: header, type: ServiceResponseHeader (struct)

    {
        binary_write_recursive_ServiceResponseHeader(parent_off + 0, bw_container, allocator, js_obj.header);
    }
    
    // member: body, type: GetWorldTimeResponse (struct)

    {
        binary_write_recursive_GetWorldTimeResponse(parent_off + 272, bw_container, allocator, js_obj.body);
    }
    
}
