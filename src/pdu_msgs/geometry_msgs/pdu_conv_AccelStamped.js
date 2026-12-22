import * as PduUtils from '../pdu_utils.js';
import { AccelStamped } from './pdu_jstype_AccelStamped.js';
import { Header } from '../std_msgs/pdu_jstype_Header.js';
import { binary_read_recursive_Header, binary_write_recursive_Header } from '../std_msgs/pdu_conv_Header.js';
import { Accel } from './pdu_jstype_Accel.js';
import { binary_read_recursive_Accel, binary_write_recursive_Accel } from './pdu_conv_Accel.js';


/**
 * Deserializes a binary PDU into a AccelStamped object.
 * @param {ArrayBuffer} binary_data
 * @returns { AccelStamped }
 */
export function pduToJs_AccelStamped(binary_data) {
    const js_obj = new AccelStamped();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_AccelStamped(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_AccelStamped(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: header, type: std_msgs/Header (struct)

    {
        const tmp_obj = new Header();
        binary_read_recursive_Header(meta, binary_data, tmp_obj, base_off + 0);
        js_obj.header = tmp_obj;
    }
    
    // member: accel, type: Accel (struct)

    {
        const tmp_obj = new Accel();
        binary_read_recursive_Accel(meta, binary_data, tmp_obj, base_off + 136);
        js_obj.accel = tmp_obj;
    }
    
    return js_obj;
}

/**
 * Serializes a AccelStamped object into a binary PDU.
 * @param { AccelStamped } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_AccelStamped(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_AccelStamped(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 184);
}

export function binary_write_recursive_AccelStamped(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: header, type: std_msgs/Header (struct)

    {
        binary_write_recursive_Header(parent_off + 0, bw_container, allocator, js_obj.header);
    }
    
    // member: accel, type: Accel (struct)

    {
        binary_write_recursive_Accel(parent_off + 136, bw_container, allocator, js_obj.accel);
    }
    
}
