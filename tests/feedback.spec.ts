import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import SDialog from '../packages/base/dialog/dialog.vue';
import SConfirmBox from '../packages/base/confirm-box/confirm-box.vue';
import SImagePreview from '../packages/base/image-preview/image-preview.vue';
import { showMessage } from '../packages/base/message/index';
import { showNotification } from '../packages/base/notification/index';

describe('SDialog', () => {
  it('renders the title and the content', () => {
    const wrapper = mount(SDialog, {
      propsData: { visible: true, title: 'A dialog' },
      slots: { default: '<p class="content">Body</p>' }
    });

    expect(wrapper.find('.sw-dialog__header-center').text()).toBe('A dialog');
    expect(wrapper.find('.sw-dialog__body .content').exists()).toBe(true);
  });

  it('emits update:visible and close when the mask is clicked', async () => {
    const wrapper = mount(SDialog, { propsData: { visible: true } });

    await wrapper.find('.sw-dialog__mask').trigger('click');

    expect(wrapper.emitted('update:visible')).toEqual([[false]]);
    expect(wrapper.emitted('close')).toBeTruthy();
  });

  it('does not close when maskClose is disabled', async () => {
    const wrapper = mount(SDialog, {
      propsData: { visible: true, maskClose: false }
    });

    await wrapper.find('.sw-dialog__mask').trigger('click');

    expect(wrapper.emitted('update:visible')).toBeFalsy();
  });

  it('is moved to the body when appendToBody is set', () => {
    const wrapper = mount(SDialog, {
      propsData: { visible: true, appendToBody: true },
      attachTo: document.body
    });

    expect(document.body.contains(wrapper.element)).toBe(true);
    expect(wrapper.element.parentElement).toBe(document.body);

    wrapper.destroy();
  });
});

describe('SConfirmBox', () => {
  it('renders the title and the content', () => {
    const wrapper = mount(SConfirmBox, {
      propsData: { show: true, title: 'Are you sure?', content: 'Really?' }
    });

    expect(wrapper.find('.sw-confirm-box__title').text()).toBe('Are you sure?');
    expect(wrapper.find('.sw-confirm-box__body').text()).toBe('Really?');
  });

  it('awaits the onConfirm callback before it closes', async () => {
    let resolve: (() => void) | undefined;
    const onConfirm = vi.fn(
      () => new Promise<void>(r => {
        resolve = r;
      })
    );
    const wrapper = mount(SConfirmBox, {
      propsData: { show: true, onConfirm }
    });

    await wrapper.findAll('.sw-confirm-box__footer button').at(1).trigger('click');
    await wrapper.vm.$nextTick();

    expect(onConfirm).toHaveBeenCalledTimes(1);
    // the button shows the spinner while the promise is pending
    expect(wrapper.find('.sw-button__loading').exists()).toBe(true);
    expect(wrapper.emitted('update:show')).toBeFalsy();

    resolve!();
    await wrapper.vm.$nextTick();
    await new Promise(r => setTimeout(r, 0));

    expect(wrapper.emitted('update:show')).toEqual([[false]]);
  });

  it('calls the onCancel callback', async () => {
    const onCancel = vi.fn();
    const wrapper = mount(SConfirmBox, { propsData: { show: true, onCancel } });

    await wrapper.findAll('.sw-confirm-box__footer button').at(0).trigger('click');

    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(wrapper.emitted('update:show')).toEqual([[false]]);
  });

  it('does not emit confirm or cancel', async () => {
    const wrapper = mount(SConfirmBox, { propsData: { show: true } });

    await wrapper.findAll('.sw-confirm-box__footer button').at(1).trigger('click');
    await wrapper.findAll('.sw-confirm-box__footer button').at(0).trigger('click');

    expect(wrapper.emitted('confirm')).toBeFalsy();
    expect(wrapper.emitted('cancel')).toBeFalsy();
  });

  it('calls the onClose callback', async () => {
    const onClose = vi.fn();
    const wrapper = mount(SConfirmBox, { propsData: { show: true, onClose } });

    await wrapper.find('.sw-confirm-box__close').trigger('click');

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(wrapper.emitted('update:show')).toEqual([[false]]);
  });
});

describe('SImagePreview', () => {
  it('opens and closes the preview', async () => {
    const wrapper = mount(SImagePreview, {
      propsData: { src: 'https://example.com/image.png' },
      attachTo: document.body
    });

    await wrapper.find('img').trigger('click');
    await wrapper.vm.$nextTick();

    expect(document.body.querySelector('.sw-image-preview__mask')).toBeTruthy();

    await wrapper.find('.sw-image-preview__mask').trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.find('.sw-image-preview__mask').isVisible()).toBe(false);

    wrapper.destroy();
  });
});

describe('showMessage', () => {
  it('renders the message without interpreting it as markup', () => {
    showMessage({ message: '<img src=x onerror="alert(1)">' });

    const container = document.querySelector('.sw-message-container')!;
    expect(container).toBeTruthy();
    expect(container.querySelector('img')).toBeNull();
    expect(container.textContent).toContain('<img src=x onerror="alert(1)">');

    container.remove();
  });

  it('renders the message with the type', () => {
    showMessage({ message: 'Saved', type: 'success' });

    const container = document.querySelector('.sw-message-container')!;
    expect(container.querySelector('.sw-message__success')).toBeTruthy();
    expect(container.textContent).toContain('Saved');

    container.remove();
  });
});

describe('showNotification', () => {
  it('renders the notification without interpreting it as markup', () => {
    showNotification({
      title: 'Title',
      message: '<script>alert(1)</script>'
    });

    const container = document.querySelector('.sw-notification-container')!;
    expect(container).toBeTruthy();
    expect(container.querySelector('script')).toBeNull();
    expect(container.textContent).toContain('<script>alert(1)</script>');
    expect(container.querySelector('.sw-notification__title')!.textContent).toBe(
      'Title'
    );

    container.remove();
  });
});
