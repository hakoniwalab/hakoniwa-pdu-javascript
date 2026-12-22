import * as PduUtils from '../pdu_utils.js';
import { Transform } from './pdu_jstype_Transform.js';
import { Vector3 } from './pdu_jstype_Vector3.js';
import { binary_read_recursive_Vector3, binary_write_recursive_Vector3 } from './pdu_conv_Vector3.js';
import { Quaternion } from './pdu_jstype_Quaternion.js';
import { binary_read_recursive_Quaternion, binary_write_recursive_Quaternion } from './pdu_conv_Quaternion.js';


/**
 * Deserializes a binary PDU into a Transform object.
 * @param {ArrayBuffer} binary_data
 * @returns { Transform }
 */
export function pduToJs_Transform(binary_data) {
    const js_obj = new Transform();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_Transform(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_Transform(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: translation, type: Vector3 (struct)

    {
        const tmp_obj = new Vector3();
        binary_read_recursive_Vector3(meta, binary_data, tmp_obj, base_off + 0);
        js_obj.translation = tmp_obj;
    }
    
    // member: rotation, type: Quaternion (struct)

    {
        const tmp_obj = new Quaternion();
        binary_read_recursive_Quaternion(meta, binary_data, tmp_obj, base_off + 24);
        js_obj.rotation = tmp_obj;
    }
    
    return js_obj;
}

/**
 * Serializes a Transform object into a binary PDU.
 * @param { Transform } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_Transform(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_Transform(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 56);
}

export function binary_write_recursive_Transform(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: translation, type: Vector3 (struct)

    {
        binary_write_recursive_Vector3(parent_off + 0, bw_container, allocator, js_obj.translation);
    }
    
    // member: rotation, type: Quaternion (struct)

    {
        binary_write_recursive_Quaternion(parent_off + 24, bw_container, allocator, js_obj.rotation);
    }
    
}
