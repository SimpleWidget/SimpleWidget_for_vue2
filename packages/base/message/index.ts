import SMessage from './message.vue';

SMessage.install = function (app) {
  app.component('SMessage', SMessage);
};

export { SMessage };

/**
 * Programmatic message service.
 *
 * The toast is built with the real component instead of an `innerHTML` string,
 * so user supplied content can never be interpreted as markup.
 */
let messageContainer: HTMLElement | null = null;

export interface ShowMessageOptions {
  message: string;
  type?: 'default' | 'primary' | 'success' | 'danger' | 'warning';
  duration?: number;
  close?: boolean;
  round?: boolean;
  placement?: 'top' | 'top-left' | 'top-right' | 'bottom' | 'bottom-left' | 'bottom-right';
}

export function showMessage(options: ShowMessageOptions): void {
  if (typeof document === 'undefined') return;

  // The container is cached, but it is recreated when it was removed from
  // the document in the meantime.
  if (!messageContainer || !messageContainer.isConnected) {
    messageContainer = document.createElement('div');
    messageContainer.className = 'sw-message-container';
    document.body.appendChild(messageContainer);
  }

  const container = document.createElement('div');
  container.style.cssText = 'position: fixed; z-index: 9999;';

  const placement = options.placement || 'top';
  if (placement === 'top') {
    container.style.top = '20px';
    container.style.left = '50%';
    container.style.transform = 'translateX(-50%)';
  } else if (placement === 'top-left') {
    container.style.top = '20px';
    container.style.left = '20px';
  } else if (placement === 'top-right') {
    container.style.top = '20px';
    container.style.right = '20px';
  } else if (placement === 'bottom') {
    container.style.bottom = '20px';
    container.style.left = '50%';
    container.style.transform = 'translateX(-50%)';
  } else if (placement === 'bottom-left') {
    container.style.bottom = '20px';
    container.style.left = '20px';
  } else if (placement === 'bottom-right') {
    container.style.bottom = '20px';
    container.style.right = '20px';
  }

  messageContainer.appendChild(container);

  const host = document.createElement('div');
  container.appendChild(host);

  const vm = new SMessage({
    propsData: {
      message: options.message,
      type: options.type,
      duration: options.duration,
      close: options.close,
      round: options.round,
      placement: options.placement
    }
  });

  let destroyed = false;
  const destroy = () => {
    if (destroyed) return;
    destroyed = true;
    if (container.parentNode) {
      container.parentNode.removeChild(container);
    }
    vm.$destroy();
  };

  vm.$on('close', () => {
    // Give the leave transition a chance to run before the node is removed.
    setTimeout(destroy, 400);
  });

  vm.$mount(host);

  if (options.duration && options.duration > 0) {
    setTimeout(() => {
      destroy();
    }, options.duration);
  }
}

if (typeof window !== 'undefined') {
  (window as any).showMessage = showMessage;
}
