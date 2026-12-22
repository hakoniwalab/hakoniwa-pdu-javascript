import * as PduUtils from '../pdu_utils.js';
import { Ev3PduTouchSensor } from './pdu_jstype_Ev3PduTouchSensor.js';


/**
 * Deserializes a binary PDU into a Ev3PduTouchSensor object.
 * @param {ArrayBuffer} binary_data
 * @returns { Ev3PduTouchSensor }
 */
export function pduToJs_Ev3PduTouchSensor(binary_data) {
    const js_obj = new Ev3PduTouchSensor();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_Ev3PduTouchSensor(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_Ev3PduTouchSensor(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: value, type: uint32 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 0, 4);
        js_obj.value = PduUtils.binToValue("uint32", bin);
    }
    
    return js_obj;
}

/**
 * Serializes a Ev3PduTouchSensor object into a binary PDU.
 * @param { Ev3PduTouchSensor } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_Ev3PduTouchSensor(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_Ev3PduTouchSensor(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 8);
}

export function binary_write_recursive_Ev3PduTouchSensor(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: value, type: uint32 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint32", js_obj.value, 4);
        allocator.add(bin, parent_off + 0);
    }
    
}
