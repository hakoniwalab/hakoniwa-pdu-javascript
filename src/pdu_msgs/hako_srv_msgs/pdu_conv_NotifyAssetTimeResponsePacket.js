import * as PduUtils from '../pdu_utils.js';
import { NotifyAssetTimeResponsePacket } from './pdu_jstype_NotifyAssetTimeResponsePacket.js';
import { ServiceResponseHeader } from './pdu_jstype_ServiceResponseHeader.js';
import { binary_read_recursive_ServiceResponseHeader, binary_write_recursive_ServiceResponseHeader } from './pdu_conv_ServiceResponseHeader.js';
import { NotifyAssetTimeResponse } from './pdu_jstype_NotifyAssetTimeResponse.js';
import { binary_read_recursive_NotifyAssetTimeResponse, binary_write_recursive_NotifyAssetTimeResponse } from './pdu_conv_NotifyAssetTimeResponse.js';


/**
 * Deserializes a binary PDU into a NotifyAssetTimeResponsePacket object.
 * @param {ArrayBuffer} binary_data
 * @returns { NotifyAssetTimeResponsePacket }
 */
export function pduToJs_NotifyAssetTimeResponsePacket(binary_data) {
    const js_obj = new NotifyAssetTimeResponsePacket();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_NotifyAssetTimeResponsePacket(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_NotifyAssetTimeResponsePacket(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: header, type: ServiceResponseHeader (struct)

    {
        const tmp_obj = new ServiceResponseHeader();
        binary_read_recursive_ServiceResponseHeader(meta, binary_data, tmp_obj, base_off + 0);
        js_obj.header = tmp_obj;
    }
    
    // member: body, type: NotifyAssetTimeResponse (struct)

    {
        const tmp_obj = new NotifyAssetTimeResponse();
        binary_read_recursive_NotifyAssetTimeResponse(meta, binary_data, tmp_obj, base_off + 268);
        js_obj.body = tmp_obj;
    }
    
    return js_obj;
}

/**
 * Serializes a NotifyAssetTimeResponsePacket object into a binary PDU.
 * @param { NotifyAssetTimeResponsePacket } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_NotifyAssetTimeResponsePacket(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_NotifyAssetTimeResponsePacket(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 272);
}

export function binary_write_recursive_NotifyAssetTimeResponsePacket(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: header, type: ServiceResponseHeader (struct)

    {
        binary_write_recursive_ServiceResponseHeader(parent_off + 0, bw_container, allocator, js_obj.header);
    }
    
    // member: body, type: NotifyAssetTimeResponse (struct)

    {
        binary_write_recursive_NotifyAssetTimeResponse(parent_off + 268, bw_container, allocator, js_obj.body);
    }
    
}
