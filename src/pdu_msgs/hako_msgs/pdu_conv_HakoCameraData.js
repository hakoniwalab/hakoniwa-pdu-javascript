import * as PduUtils from '../pdu_utils.js';
import { HakoCameraData } from './pdu_jstype_HakoCameraData.js';
import { CompressedImage } from '../sensor_msgs/pdu_jstype_CompressedImage.js';
import { binary_read_recursive_CompressedImage, binary_write_recursive_CompressedImage } from '../sensor_msgs/pdu_conv_CompressedImage.js';


/**
 * Deserializes a binary PDU into a HakoCameraData object.
 * @param {ArrayBuffer} binary_data
 * @returns { HakoCameraData }
 */
export function pduToJs_HakoCameraData(binary_data) {
    const js_obj = new HakoCameraData();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_HakoCameraData(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_HakoCameraData(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: request_id, type: int32 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 0, 4);
        js_obj.request_id = PduUtils.binToValue("int32", bin);
    }
    
    // member: image, type: sensor_msgs/CompressedImage (struct)

    {
        const tmp_obj = new CompressedImage();
        binary_read_recursive_CompressedImage(meta, binary_data, tmp_obj, base_off + 4);
        js_obj.image = tmp_obj;
    }
    
    return js_obj;
}

/**
 * Serializes a HakoCameraData object into a binary PDU.
 * @param { HakoCameraData } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_HakoCameraData(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_HakoCameraData(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 280);
}

export function binary_write_recursive_HakoCameraData(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: request_id, type: int32 (primitive)

    
    {
        const bin = PduUtils.typeToBin("int32", js_obj.request_id, 4);
        allocator.add(bin, parent_off + 0);
    }
    
    // member: image, type: sensor_msgs/CompressedImage (struct)

    {
        binary_write_recursive_CompressedImage(parent_off + 4, bw_container, allocator, js_obj.image);
    }
    
}
