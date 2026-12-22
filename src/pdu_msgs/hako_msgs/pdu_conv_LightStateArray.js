import * as PduUtils from '../pdu_utils.js';
import { LightStateArray } from './pdu_jstype_LightStateArray.js';
import { LightState } from './pdu_jstype_LightState.js';
import { binary_read_recursive_LightState, binary_write_recursive_LightState } from './pdu_conv_LightState.js';


/**
 * Deserializes a binary PDU into a LightStateArray object.
 * @param {ArrayBuffer} binary_data
 * @returns { LightStateArray }
 */
export function pduToJs_LightStateArray(binary_data) {
    const js_obj = new LightStateArray();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_LightStateArray(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_LightStateArray(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: stamp_usec, type: uint64 (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 0, 8);
        js_obj.stamp_usec = PduUtils.binToValue("uint64", bin);
    }
    
    // member: carrier, type: string (primitive)

    
    {
        const bin = PduUtils.readBinary(binary_data, base_off + 8, 128);
        js_obj.carrier = PduUtils.binToValue("string", bin);
    }
    
    // member: lights, type: LightState (struct)

    { // varray
        const array_size = view.getInt32(base_off + 136, littleEndian);
        const offset_from_heap = view.getInt32(base_off + 136 + 4, littleEndian);
        const one_elm_size = 152;
        const array_value = [];
        for (let i = 0; i < array_size; i++) {
            const tmp_obj = new LightState();
            const item_offset = meta.heap_off + offset_from_heap + (i * one_elm_size);
            binary_read_recursive_LightState(meta, binary_data, tmp_obj, item_offset);
            array_value.push(tmp_obj);
        }
        js_obj.lights = array_value;
    }
    
    return js_obj;
}

/**
 * Serializes a LightStateArray object into a binary PDU.
 * @param { LightStateArray } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_LightStateArray(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_LightStateArray(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 144);
}

export function binary_write_recursive_LightStateArray(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: stamp_usec, type: uint64 (primitive)

    
    {
        const bin = PduUtils.typeToBin("uint64", js_obj.stamp_usec, 8);
        allocator.add(bin, parent_off + 0);
    }
    
    // member: carrier, type: string (primitive)

    
    {
        const bin = PduUtils.typeToBin("string", js_obj.carrier, 128);
        allocator.add(bin, parent_off + 8);
    }
    
    // member: lights, type: LightState (struct)

    { // varray
        const offset_from_heap = bw_container.heap_allocator.size();
        const array_size = js_obj.lights.length;
        const one_elm_size = 152;
        const array_base_offset = bw_container.heap_allocator.add(new ArrayBuffer(one_elm_size * array_size));
        for (let item_index = 0; item_index < array_size; item_index++) {
            const item_offset = array_base_offset + (item_index * one_elm_size);
            binary_write_recursive_LightState(item_offset, bw_container, bw_container.heap_allocator, js_obj.lights[item_index]);
        }

        const ref_buffer = new ArrayBuffer(8);
        const ref_view = new DataView(ref_buffer);
        ref_view.setInt32(0, array_size, littleEndian); // array_size
        ref_view.setInt32(4, offset_from_heap, littleEndian);
        allocator.add(ref_buffer, parent_off + 136);
    }
    
}
