import * as PduUtils from '../pdu_utils.js';
import { AckermannStepRequestPacket } from './pdu_jstype_AckermannStepRequestPacket.js';
import { ServiceRequestHeader } from './pdu_jstype_ServiceRequestHeader.js';
import { binary_read_recursive_ServiceRequestHeader, binary_write_recursive_ServiceRequestHeader } from './pdu_conv_ServiceRequestHeader.js';
import { AckermannStepRequest } from './pdu_jstype_AckermannStepRequest.js';
import { binary_read_recursive_AckermannStepRequest, binary_write_recursive_AckermannStepRequest } from './pdu_conv_AckermannStepRequest.js';


/**
 * Deserializes a binary PDU into a AckermannStepRequestPacket object.
 * @param {ArrayBuffer} binary_data
 * @returns { AckermannStepRequestPacket }
 */
export function pduToJs_AckermannStepRequestPacket(binary_data) {
    const js_obj = new AckermannStepRequestPacket();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_AckermannStepRequestPacket(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_AckermannStepRequestPacket(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: header, type: ServiceRequestHeader (struct)

    {
        const tmp_obj = new ServiceRequestHeader();
        binary_read_recursive_ServiceRequestHeader(meta, binary_data, tmp_obj, base_off + 0);
        js_obj.header = tmp_obj;
    }
    
    // member: body, type: AckermannStepRequest (struct)

    {
        const tmp_obj = new AckermannStepRequest();
        binary_read_recursive_AckermannStepRequest(meta, binary_data, tmp_obj, base_off + 272);
        js_obj.body = tmp_obj;
    }
    
    return js_obj;
}

/**
 * Serializes a AckermannStepRequestPacket object into a binary PDU.
 * @param { AckermannStepRequestPacket } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_AckermannStepRequestPacket(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_AckermannStepRequestPacket(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 312);
}

export function binary_write_recursive_AckermannStepRequestPacket(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: header, type: ServiceRequestHeader (struct)

    {
        binary_write_recursive_ServiceRequestHeader(parent_off + 0, bw_container, allocator, js_obj.header);
    }
    
    // member: body, type: AckermannStepRequest (struct)

    {
        binary_write_recursive_AckermannStepRequest(parent_off + 272, bw_container, allocator, js_obj.body);
    }
    
}
