import * as PduUtils from '../pdu_utils.js';
import { SimControlRequest } from './pdu_jstype_SimControlRequest.js';


/**
 * Deserializes a binary PDU into a SimControlRequest object.
 * @param {ArrayBuffer} binary_data
 * @returns { SimControlRequest }
 */
export function pduToJs_SimControlRequest(binary_data) {
    const js_obj = new SimControlRequest();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_SimControlRequest(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_SimControlRequest(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: name, type: string (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 0, 128);
        js_obj.name = PduUtils.binToValue("string", bin);
    }
    
    // member: op, type: uint32 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 128, 4);
        js_obj.op = PduUtils.binToValue("uint32", bin);
    }
    
    return js_obj;
}

/**
 * Serializes a SimControlRequest object into a binary PDU.
 * @param { SimControlRequest } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_SimControlRequest(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_SimControlRequest(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 136);
}

export function binary_write_recursive_SimControlRequest(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: name, type: string (primitive)

    
    {
        const bin = PduUtils.typeToBin("string", js_obj.name, 128);
        allocator.add(bin, parent_off + 0);
    }
    
    // member: op, type: uint32 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint32", js_obj.op, 4);
        allocator.add(bin, parent_off + 128);
    }
    
}
