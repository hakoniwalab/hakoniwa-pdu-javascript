import * as PduUtils from '../pdu_utils.js';
import { NotifyAssetTimeRequest } from './pdu_jstype_NotifyAssetTimeRequest.js';
import { LogicalTime } from './pdu_jstype_LogicalTime.js';
import { binary_read_recursive_LogicalTime, binary_write_recursive_LogicalTime } from './pdu_conv_LogicalTime.js';


/**
 * Deserializes a binary PDU into a NotifyAssetTimeRequest object.
 * @param {ArrayBuffer} binary_data
 * @returns { NotifyAssetTimeRequest }
 */
export function pduToJs_NotifyAssetTimeRequest(binary_data) {
    const js_obj = new NotifyAssetTimeRequest();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_NotifyAssetTimeRequest(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_NotifyAssetTimeRequest(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: session_id, type: uint64 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 0, 8);
        js_obj.session_id = PduUtils.binToValue("uint64", bin);
    }
    
    // member: asset_time, type: LogicalTime (struct)

    {
        const tmp_obj = new LogicalTime();
        binary_read_recursive_LogicalTime(meta, binary_data, tmp_obj, base_off + 8);
        js_obj.asset_time = tmp_obj;
    }
    
    return js_obj;
}

/**
 * Serializes a NotifyAssetTimeRequest object into a binary PDU.
 * @param { NotifyAssetTimeRequest } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_NotifyAssetTimeRequest(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_NotifyAssetTimeRequest(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 24);
}

export function binary_write_recursive_NotifyAssetTimeRequest(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: session_id, type: uint64 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint64", js_obj.session_id, 8);
        allocator.add(bin, parent_off + 0);
    }
    
    // member: asset_time, type: LogicalTime (struct)

    {
        binary_write_recursive_LogicalTime(parent_off + 8, bw_container, allocator, js_obj.asset_time);
    }
    
}
