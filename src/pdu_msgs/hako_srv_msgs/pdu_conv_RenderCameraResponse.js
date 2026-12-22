import * as PduUtils from '../pdu_utils.js';
import { RenderCameraResponse } from './pdu_jstype_RenderCameraResponse.js';
import { Image } from '../sensor_msgs/pdu_jstype_Image.js';
import { binary_read_recursive_Image, binary_write_recursive_Image } from '../sensor_msgs/pdu_conv_Image.js';


/**
 * Deserializes a binary PDU into a RenderCameraResponse object.
 * @param {ArrayBuffer} binary_data
 * @returns { RenderCameraResponse }
 */
export function pduToJs_RenderCameraResponse(binary_data) {
    const js_obj = new RenderCameraResponse();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_RenderCameraResponse(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_RenderCameraResponse(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: result_code, type: uint32 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 0, 4);
        js_obj.result_code = PduUtils.binToValue("uint32", bin);
    }
    
    // member: sim_time_usec, type: uint64 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 8, 8);
        js_obj.sim_time_usec = PduUtils.binToValue("uint64", bin);
    }
    
    // member: image, type: sensor_msgs/Image (struct)

    {
        const tmp_obj = new Image();
        binary_read_recursive_Image(meta, binary_data, tmp_obj, base_off + 16);
        js_obj.image = tmp_obj;
    }
    
    return js_obj;
}

/**
 * Serializes a RenderCameraResponse object into a binary PDU.
 * @param { RenderCameraResponse } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_RenderCameraResponse(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_RenderCameraResponse(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 304);
}

export function binary_write_recursive_RenderCameraResponse(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: result_code, type: uint32 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint32", js_obj.result_code, 4);
        allocator.add(bin, parent_off + 0);
    }
    
    // member: sim_time_usec, type: uint64 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint64", js_obj.sim_time_usec, 8);
        allocator.add(bin, parent_off + 8);
    }
    
    // member: image, type: sensor_msgs/Image (struct)

    {
        binary_write_recursive_Image(parent_off + 16, bw_container, allocator, js_obj.image);
    }
    
}
