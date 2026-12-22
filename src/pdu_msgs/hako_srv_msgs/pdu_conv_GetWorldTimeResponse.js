import * as PduUtils from '../pdu_utils.js';
import { GetWorldTimeResponse } from './pdu_jstype_GetWorldTimeResponse.js';
import { LogicalTime } from './pdu_jstype_LogicalTime.js';
import { binary_read_recursive_LogicalTime, binary_write_recursive_LogicalTime } from './pdu_conv_LogicalTime.js';


/**
 * Deserializes a binary PDU into a GetWorldTimeResponse object.
 * @param {ArrayBuffer} binary_data
 * @returns { GetWorldTimeResponse }
 */
export function pduToJs_GetWorldTimeResponse(binary_data) {
    const js_obj = new GetWorldTimeResponse();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_GetWorldTimeResponse(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_GetWorldTimeResponse(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: result_code, type: uint32 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 0, 4);
        js_obj.result_code = PduUtils.binToValue("uint32", bin);
    }
    
    // member: world_time, type: LogicalTime (struct)

    {
        const tmp_obj = new LogicalTime();
        binary_read_recursive_LogicalTime(meta, binary_data, tmp_obj, base_off + 8);
        js_obj.world_time = tmp_obj;
    }
    
    return js_obj;
}

/**
 * Serializes a GetWorldTimeResponse object into a binary PDU.
 * @param { GetWorldTimeResponse } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_GetWorldTimeResponse(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_GetWorldTimeResponse(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 24);
}

export function binary_write_recursive_GetWorldTimeResponse(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: result_code, type: uint32 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint32", js_obj.result_code, 4);
        allocator.add(bin, parent_off + 0);
    }
    
    // member: world_time, type: LogicalTime (struct)

    {
        binary_write_recursive_LogicalTime(parent_off + 8, bw_container, allocator, js_obj.world_time);
    }
    
}
