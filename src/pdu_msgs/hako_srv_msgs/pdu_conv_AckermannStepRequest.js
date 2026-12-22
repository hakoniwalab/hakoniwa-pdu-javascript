import * as PduUtils from '../pdu_utils.js';
import { AckermannStepRequest } from './pdu_jstype_AckermannStepRequest.js';
import { AckermannDrive } from '../ackermann_msgs/pdu_jstype_AckermannDrive.js';
import { binary_read_recursive_AckermannDrive, binary_write_recursive_AckermannDrive } from '../ackermann_msgs/pdu_conv_AckermannDrive.js';


/**
 * Deserializes a binary PDU into a AckermannStepRequest object.
 * @param {ArrayBuffer} binary_data
 * @returns { AckermannStepRequest }
 */
export function pduToJs_AckermannStepRequest(binary_data) {
    const js_obj = new AckermannStepRequest();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_AckermannStepRequest(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_AckermannStepRequest(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: step, type: uint64 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 0, 8);
        js_obj.step = PduUtils.binToValue("uint64", bin);
    }
    
    // member: drive, type: ackermann_msgs/AckermannDrive (struct)

    {
        const tmp_obj = new AckermannDrive();
        binary_read_recursive_AckermannDrive(meta, binary_data, tmp_obj, base_off + 8);
        js_obj.drive = tmp_obj;
    }
    
    // member: tire_friction, type: float64 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 32, 8);
        js_obj.tire_friction = PduUtils.binToValue("float64", bin);
    }
    
    return js_obj;
}

/**
 * Serializes a AckermannStepRequest object into a binary PDU.
 * @param { AckermannStepRequest } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_AckermannStepRequest(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_AckermannStepRequest(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 40);
}

export function binary_write_recursive_AckermannStepRequest(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: step, type: uint64 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint64", js_obj.step, 8);
        allocator.add(bin, parent_off + 0);
    }
    
    // member: drive, type: ackermann_msgs/AckermannDrive (struct)

    {
        binary_write_recursive_AckermannDrive(parent_off + 8, bw_container, allocator, js_obj.drive);
    }
    
    // member: tire_friction, type: float64 (primitive)

    
    {
        const bin = PduUtils.typeToBin("float64", js_obj.tire_friction, 8);
        allocator.add(bin, parent_off + 32);
    }
    
}
