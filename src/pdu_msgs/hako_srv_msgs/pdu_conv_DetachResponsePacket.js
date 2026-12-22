import * as PduUtils from '../pdu_utils.js';
import { DetachResponsePacket } from './pdu_jstype_DetachResponsePacket.js';
import { ServiceResponseHeader } from './pdu_jstype_ServiceResponseHeader.js';
import { binary_read_recursive_ServiceResponseHeader, binary_write_recursive_ServiceResponseHeader } from './pdu_conv_ServiceResponseHeader.js';
import { DetachResponse } from './pdu_jstype_DetachResponse.js';
import { binary_read_recursive_DetachResponse, binary_write_recursive_DetachResponse } from './pdu_conv_DetachResponse.js';


/**
 * Deserializes a binary PDU into a DetachResponsePacket object.
 * @param {ArrayBuffer} binary_data
 * @returns { DetachResponsePacket }
 */
export function pduToJs_DetachResponsePacket(binary_data) {
    const js_obj = new DetachResponsePacket();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_DetachResponsePacket(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_DetachResponsePacket(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: header, type: ServiceResponseHeader (struct)

    {
        const tmp_obj = new ServiceResponseHeader();
        binary_read_recursive_ServiceResponseHeader(meta, binary_data, tmp_obj, base_off + 0);
        js_obj.header = tmp_obj;
    }
    
    // member: body, type: DetachResponse (struct)

    {
        const tmp_obj = new DetachResponse();
        binary_read_recursive_DetachResponse(meta, binary_data, tmp_obj, base_off + 268);
        js_obj.body = tmp_obj;
    }
    
    return js_obj;
}

/**
 * Serializes a DetachResponsePacket object into a binary PDU.
 * @param { DetachResponsePacket } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_DetachResponsePacket(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_DetachResponsePacket(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 272);
}

export function binary_write_recursive_DetachResponsePacket(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: header, type: ServiceResponseHeader (struct)

    {
        binary_write_recursive_ServiceResponseHeader(parent_off + 0, bw_container, allocator, js_obj.header);
    }
    
    // member: body, type: DetachResponse (struct)

    {
        binary_write_recursive_DetachResponse(parent_off + 268, bw_container, allocator, js_obj.body);
    }
    
}
