import * as PduUtils from '../pdu_utils.js';
import { HakoCmdHeader } from './pdu_jstype_HakoCmdHeader.js';


/**
 * Deserializes a binary PDU into a HakoCmdHeader object.
 * @param {ArrayBuffer} binary_data
 * @returns { HakoCmdHeader }
 */
export function pduToJs_HakoCmdHeader(binary_data) {
    const js_obj = new HakoCmdHeader();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_HakoCmdHeader(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_HakoCmdHeader(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: request, type: bool (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 0, 4);
        js_obj.request = PduUtils.binToValue("bool", bin);
    }
    
    // member: result, type: bool (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 4, 4);
        js_obj.result = PduUtils.binToValue("bool", bin);
    }
    
    // member: result_code, type: int32 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 8, 4);
        js_obj.result_code = PduUtils.binToValue("int32", bin);
    }
    
    return js_obj;
}

/**
 * Serializes a HakoCmdHeader object into a binary PDU.
 * @param { HakoCmdHeader } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_HakoCmdHeader(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_HakoCmdHeader(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 16);
}

export function binary_write_recursive_HakoCmdHeader(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: request, type: bool (primitive)

    
    {
        const bin = PduUtils.typeToBin("bool", js_obj.request, 4);
        allocator.add(bin, parent_off + 0);
    }
    
    // member: result, type: bool (primitive)

    
    {
        const bin = PduUtils.typeToBin("bool", js_obj.result, 4);
        allocator.add(bin, parent_off + 4);
    }
    
    // member: result_code, type: int32 (primitive)

    
    {
        const bin = PduUtils.typeToBin("int32", js_obj.result_code, 4);
        allocator.add(bin, parent_off + 8);
    }
    
}
