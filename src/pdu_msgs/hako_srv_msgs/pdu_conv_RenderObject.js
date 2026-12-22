import * as PduUtils from '../pdu_utils.js';
import { RenderObject } from './pdu_jstype_RenderObject.js';
import { Pose } from '../geometry_msgs/pdu_jstype_Pose.js';
import { binary_read_recursive_Pose, binary_write_recursive_Pose } from '../geometry_msgs/pdu_conv_Pose.js';


/**
 * Deserializes a binary PDU into a RenderObject object.
 * @param {ArrayBuffer} binary_data
 * @returns { RenderObject }
 */
export function pduToJs_RenderObject(binary_data) {
    const js_obj = new RenderObject();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_RenderObject(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_RenderObject(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: name, type: string (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 0, 128);
        js_obj.name = PduUtils.binToValue("string", bin);
    }
    
    // member: model, type: string (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 128, 128);
        js_obj.model = PduUtils.binToValue("string", bin);
    }
    
    // member: pose, type: geometry_msgs/Pose (struct)

    {
        const tmp_obj = new Pose();
        binary_read_recursive_Pose(meta, binary_data, tmp_obj, base_off + 256);
        js_obj.pose = tmp_obj;
    }
    
    return js_obj;
}

/**
 * Serializes a RenderObject object into a binary PDU.
 * @param { RenderObject } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_RenderObject(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_RenderObject(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 312);
}

export function binary_write_recursive_RenderObject(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: name, type: string (primitive)

    
    {
        const bin = PduUtils.typeToBin("string", js_obj.name, 128);
        allocator.add(bin, parent_off + 0);
    }
    
    // member: model, type: string (primitive)

    
    {
        const bin = PduUtils.typeToBin("string", js_obj.model, 128);
        allocator.add(bin, parent_off + 128);
    }
    
    // member: pose, type: geometry_msgs/Pose (struct)

    {
        binary_write_recursive_Pose(parent_off + 256, bw_container, allocator, js_obj.pose);
    }
    
}
