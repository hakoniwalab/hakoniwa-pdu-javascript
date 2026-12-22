import * as PduUtils from '../pdu_utils.js';
import { ContactEventArray } from './pdu_jstype_ContactEventArray.js';
import { ContactEvent } from './pdu_jstype_ContactEvent.js';
import { binary_read_recursive_ContactEvent, binary_write_recursive_ContactEvent } from './pdu_conv_ContactEvent.js';


/**
 * Deserializes a binary PDU into a ContactEventArray object.
 * @param {ArrayBuffer} binary_data
 * @returns { ContactEventArray }
 */
export function pduToJs_ContactEventArray(binary_data) {
    const js_obj = new ContactEventArray();
    const meta_parser = new PduUtils.PduMetaDataParser();
    const meta = meta_parser.load_pdu_meta(binary_data);
    if (meta === null) {
        throw new Error("Invalid PDU binary data: MetaData not found or corrupted");
    }
    binary_read_recursive_ContactEventArray(meta, binary_data, js_obj, meta.base_off);
    return js_obj;
}

export function binary_read_recursive_ContactEventArray(meta, binary_data, js_obj, base_off) {
    const view = new DataView(binary_data);
    const littleEndian = true;
    // member: events, type: ContactEvent (struct)

    { // varray
        const array_size = view.getInt32(base_off + 0, littleEndian);
        const offset_from_heap = view.getInt32(base_off + 0 + 4, littleEndian);
        const one_elm_size = 432;
        const array_value = [];
        for (let i = 0; i < array_size; i++) {
            const tmp_obj = new ContactEvent();
            const item_offset = meta.heap_off + offset_from_heap + (i * one_elm_size);
            binary_read_recursive_ContactEvent(meta, binary_data, tmp_obj, item_offset);
            array_value.push(tmp_obj);
        }
        js_obj.events = array_value;
    }
    
    return js_obj;
}

/**
 * Serializes a ContactEventArray object into a binary PDU.
 * @param { ContactEventArray } js_obj
 * @returns {ArrayBuffer}
 */
export function jsToPdu_ContactEventArray(js_obj) {
    const base_allocator = new PduUtils.DynamicAllocator();
    const bw_container = new PduUtils.BinaryWriterContainer(new PduUtils.PduMetaData());

    binary_write_recursive_ContactEventArray(0, bw_container, base_allocator, js_obj);

    return PduUtils.buildPdu(base_allocator, bw_container, 8);
}

export function binary_write_recursive_ContactEventArray(parent_off, bw_container, allocator, js_obj) {
    const littleEndian = true;
    // member: events, type: ContactEvent (struct)

    { // varray
        const offset_from_heap = bw_container.heap_allocator.size();
        const array_size = js_obj.events.length;
        const one_elm_size = 432;
        const array_base_offset = bw_container.heap_allocator.add(new ArrayBuffer(one_elm_size * array_size));
        for (let item_index = 0; item_index < array_size; item_index++) {
            const item_offset = array_base_offset + (item_index * one_elm_size);
            binary_write_recursive_ContactEvent(item_offset, bw_container, bw_container.heap_allocator, js_obj.events[item_index]);
        }

        const ref_buffer = new ArrayBuffer(8);
        const ref_view = new DataView(ref_buffer);
        ref_view.setInt32(0, array_size, littleEndian); // array_size
        ref_view.setInt32(4, offset_from_heap, littleEndian);
        allocator.add(ref_buffer, parent_off + 0);
    }
    
}
