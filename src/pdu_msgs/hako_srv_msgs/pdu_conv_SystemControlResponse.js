import * as PduUtils from '../pdu_utils.js';
import { SystemControlResponse } from './pdu_jstype_SystemControlResponse.js';


/**
 * Deserializes a binary PDU into a SystemControlResponse object.
 * @param {ArrayBuffer} binary_data
 * @returns { SystemControlResponse }
 */
export function pduToJs_SystemControlResponse(binary_data) {
    const js_obj = new SystemControlResponse();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_SystemControlResponse(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_SystemControlResponse(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: status_code, type: uint32 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 0, 4);
        js_obj.status_code = PduUtils.binToValue("uint32", bin);
    }
    
    // member: message, type: string (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 4, 128);
        js_obj.message = PduUtils.binToValue("string", bin);
    }
    
    return js_obj;
}

/**
 * Serializes a SystemControlResponse object into a binary PDU.
 * @param { SystemControlResponse } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_SystemControlResponse(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_SystemControlResponse(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 136);
}

export function binary_write_recursive_SystemControlResponse(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: status_code, type: uint32 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint32", js_obj.status_code, 4);
        allocator.add(bin, parent_off + 0);
    }
    
    // member: message, type: string (primitive)

    
    {
        const bin = PduUtils.typeToBin("string", js_obj.message, 128);
        allocator.add(bin, parent_off + 4);
    }
    
}
