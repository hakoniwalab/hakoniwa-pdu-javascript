import * as PduUtils from '../pdu_utils.js';
import { NotifyAssetTimeRequestPacket } from './pdu_jstype_NotifyAssetTimeRequestPacket.js';
import { ServiceRequestHeader } from './pdu_jstype_ServiceRequestHeader.js';
import { binary_read_recursive_ServiceRequestHeader, binary_write_recursive_ServiceRequestHeader } from './pdu_conv_ServiceRequestHeader.js';
import { NotifyAssetTimeRequest } from './pdu_jstype_NotifyAssetTimeRequest.js';
import { binary_read_recursive_NotifyAssetTimeRequest, binary_write_recursive_NotifyAssetTimeRequest } from './pdu_conv_NotifyAssetTimeRequest.js';


/**
 * Deserializes a binary PDU into a NotifyAssetTimeRequestPacket object.
 * @param {ArrayBuffer} binary_data
 * @returns { NotifyAssetTimeRequestPacket }
 */
export function pduToJs_NotifyAssetTimeRequestPacket(binary_data) {
    const js_obj = new NotifyAssetTimeRequestPacket();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_NotifyAssetTimeRequestPacket(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_NotifyAssetTimeRequestPacket(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: header, type: ServiceRequestHeader (struct)

    {
        const tmp_obj = new ServiceRequestHeader();
        binary_read_recursive_ServiceRequestHeader(meta, binary_data, tmp_obj, base_off + 0);
        js_obj.header = tmp_obj;
    }
    
    // member: body, type: NotifyAssetTimeRequest (struct)

    {
        const tmp_obj = new NotifyAssetTimeRequest();
        binary_read_recursive_NotifyAssetTimeRequest(meta, binary_data, tmp_obj, base_off + 272);
        js_obj.body = tmp_obj;
    }
    
    return js_obj;
}

/**
 * Serializes a NotifyAssetTimeRequestPacket object into a binary PDU.
 * @param { NotifyAssetTimeRequestPacket } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_NotifyAssetTimeRequestPacket(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_NotifyAssetTimeRequestPacket(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 296);
}

export function binary_write_recursive_NotifyAssetTimeRequestPacket(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: header, type: ServiceRequestHeader (struct)

    {
        binary_write_recursive_ServiceRequestHeader(parent_off + 0, bw_container, allocator, js_obj.header);
    }
    
    // member: body, type: NotifyAssetTimeRequest (struct)

    {
        binary_write_recursive_NotifyAssetTimeRequest(parent_off + 272, bw_container, allocator, js_obj.body);
    }
    
}
