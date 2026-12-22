import * as PduUtils from '../pdu_utils.js';
import { ActionResponseHeader } from './pdu_jstype_ActionResponseHeader.js';


/**
 * Deserializes a binary PDU into a ActionResponseHeader object.
 * @param {ArrayBuffer} binary_data
 * @returns { ActionResponseHeader }
 */
export function pduToJs_ActionResponseHeader(binary_data) {
    const js_obj = new ActionResponseHeader();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_ActionResponseHeader(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_ActionResponseHeader(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: version, type: uint8 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 0, 1);
        js_obj.version = PduUtils.binToValue("uint8", bin);
    }
    
    // member: response_kind, type: uint8 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 1, 1);
        js_obj.response_kind = PduUtils.binToValue("uint8", bin);
    }
    
    // member: status, type: uint8 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 2, 1);
        js_obj.status = PduUtils.binToValue("uint8", bin);
    }
    
    // member: reserved, type: uint8 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 3, 1);
        js_obj.reserved = PduUtils.binToValue("uint8", bin);
    }
    
    // member: goal_id, type: uint8 (primitive)

    
    {
        const array_bin = PduUtils.readBinary(binary_data, base_off + 4, 16);
        js_obj.goal_id = PduUtils.binToArrayValues("uint8", array_bin, 16, 16 / 16);
    }
    
    return js_obj;
}

/**
 * Serializes a ActionResponseHeader object into a binary PDU.
 * @param { ActionResponseHeader } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_ActionResponseHeader(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_ActionResponseHeader(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 24);
}

export function binary_write_recursive_ActionResponseHeader(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: version, type: uint8 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint8", js_obj.version, 1);
        allocator.add(bin, parent_off + 0);
    }
    
    // member: response_kind, type: uint8 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint8", js_obj.response_kind, 1);
        allocator.add(bin, parent_off + 1);
    }
    
    // member: status, type: uint8 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint8", js_obj.status, 1);
        allocator.add(bin, parent_off + 2);
    }
    
    // member: reserved, type: uint8 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint8", js_obj.reserved, 1);
        allocator.add(bin, parent_off + 3);
    }
    
    // member: goal_id, type: uint8 (primitive)

    
    {
        const buffer = PduUtils.typesToBin("uint8", js_obj.goal_id, 16 / 16);
        allocator.add(buffer, parent_off + 4);
    }
    
}
