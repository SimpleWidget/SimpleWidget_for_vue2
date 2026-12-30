import SNotification from './notification.vue';

SNotification.install = function (app) {
  app.component('SNotification', SNotification);
};

export { SNotification };

/**
 * Programmatic notification service.
 *
 * The toast is built with the real component instead of an `innerHTML` string,
 * so user supplied content can never be interpreted as markup.
 */
let notificationContainer: HTMLElement | null = null;

export interface ShowNotificationOptions {
  title?: string;
  message: string;
  type?: 'default' | 'primary' | 'success' | 'danger' | 'warning';
  duration?: number;
  close?: boolean;
  round?: boolean;
  placement?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}

export function showNotification(options: ShowNotificationOptions): void {
  if (typeof document === 'undefined') return;

  // The container is cached, but it is recreated when it was removed from
  // the document in the meantime.
  if (!notificationContainer || !notificationContainer.isConnected) {
    notificationContainer = document.createElement('div');
    notificationContainer.className = 'sw-notification-container';
    document.body.appendChild(notificationContainer);
  }

  const container = document.createElement('div');
  container.style.cssText = 'position: fixed; z-index: 9999;';

  const placement = options.placement || 'top-right';
  if (placement === 'top-left') {
    container.style.top = '20px';
    container.style.left = '20px';
  } else if (placement === 'top-right') {
    container.style.top = '20px';
    container.style.right = '20px';
  } else if (placement === 'bottom-left') {
    container.style.bottom = '20px';
    container.style.left = '20px';
  } else if (placement === 'bottom-right') {
    container.style.bottom = '20px';
    container.style.right = '20px';
  }

  notificationContainer.appendChild(container);

  const host = document.createElement('div');
  container.appendChild(host);

  const vm = new SNotification({
    propsData: {
      title: options.title,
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
  (window as any).showNotification = showNotification;
}
