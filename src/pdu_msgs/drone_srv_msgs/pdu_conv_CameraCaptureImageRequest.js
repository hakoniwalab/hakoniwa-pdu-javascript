import * as PduUtils from '../pdu_utils.js';
import { CameraCaptureImageRequest } from './pdu_jstype_CameraCaptureImageRequest.js';


/**
 * Deserializes a binary PDU into a CameraCaptureImageRequest object.
 * @param {ArrayBuffer} binary_data
 * @returns { CameraCaptureImageRequest }
 */
export function pduToJs_CameraCaptureImageRequest(binary_data) {
    const js_obj = new CameraCaptureImageRequest();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_CameraCaptureImageRequest(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_CameraCaptureImageRequest(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: drone_name, type: string (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 0, 128);
        js_obj.drone_name = PduUtils.binToValue("string", bin);
    }
    
    // member: image_type, type: string (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 128, 128);
        js_obj.image_type = PduUtils.binToValue("string", bin);
    }
    
    return js_obj;
}

/**
 * Serializes a CameraCaptureImageRequest object into a binary PDU.
 * @param { CameraCaptureImageRequest } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_CameraCaptureImageRequest(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_CameraCaptureImageRequest(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 256);
}

export function binary_write_recursive_CameraCaptureImageRequest(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: drone_name, type: string (primitive)

    
    {
        const bin = PduUtils.typeToBin("string", js_obj.drone_name, 128);
        allocator.add(bin, parent_off + 0);
    }
    
    // member: image_type, type: string (primitive)

    
    {
        const bin = PduUtils.typeToBin("string", js_obj.image_type, 128);
        allocator.add(bin, parent_off + 128);
    }
    
}
