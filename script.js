if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
} else {
    init()
}

function init() {
    const data = {
        name: 'Каталог товаров',
        hasChildren: true,
        items: [
            {
                name: 'Мойки',
                hasChildren: true,
                items: [
                    {
                        name: 'Ulgran1',
                        hasChildren: true,
                        items: [
                            {
                                name: 'SMT1',
                                hasChildren: false,
                                items: []
                            },
                            {
                                name: 'SMT2',
                                hasChildren: false,
                                items: []
                            }
                        ]
                    },
                    {
                        name: 'Ulgran2',
                        hasChildren: true,
                        items: [
                            {
                                name: 'SMT3',
                                hasChildren: false,
                                items: []
                            },
                            {
                                name: 'SMT4',
                                hasChildren: false,
                                items: []
                            }
                        ]
                    }
                ]
            },{
                name: 'Фильтры',
                hasChildren: true,
                items: [
                    {
                        name: 'Ulgran3',
                        hasChildren: true,
                        items: [
                            {
                                name: 'SMT5',
                                hasChildren: false,
                                items: []
                            },
                            {
                                name: 'SMT6',
                                hasChildren: false,
                                items: []
                            }
                        ]
                    }
                ]
            }
        ]
    }


    const items = new ListItems(document.getElementById('list-items'), data)


  /*  items.render()*/
    items.init()

    /*console.log(items.renderTest(data));*/

    function ListItems(el, data) {
        this.el = el;
        this.data = data;

        this.init = function () {
            this.render();

            this.el.addEventListener('click', (event) => {
                const arrow = event.target.closest('[data-open]');
                if (!arrow) return;

                const parent = arrow.closest('[data-parent]');
                if (!parent) return;

                this.toggleItems(parent);
            });
        };

        this.render = function () {
            this.el.insertAdjacentHTML('beforeend', this.renderParent(this.data))
        }

        this.renderParent = function (data) {
            let childrenHtml = '';

            if (data.hasChildren && data.items && data.items.length > 0) {
                childrenHtml = data.items.map(child => this.renderParent(child)).join('');
            }

            return `
                <div class="list-item list-item_open" data-parent>
                    <div class="list-item__inner">
                        ${data.hasChildren
                            ? '<img class="list-item__arrow" src="img/chevron-down.png" alt="chevron-down" data-open></img>'
                            : '<img class="list-item__arrow" src="img/chevron-down.png" alt="chevron-down" style="visibility: hidden"></img>'
                        }

                        <img class="list-item__folder" src="img/folder.png" alt="folder">
                        <span>${data.name}</span>
                    </div>
                    <div class="list-item__items">
                        ${childrenHtml}
                    </div>
                </div>
            `;
        }

        // this.renderChildren = function (data) {
        //     return `
        //         <div class="list-item" data-parent>
        //             <div class="list-item__inner">
        //                 <span class="list-item__arrow-placeholder"></span>
        //                 <img class="list-item__folder" src="img/folder.png" alt="folder">
        //                 <span>${data.name}</span>
        //             </div>
        //         </div>
        //     `;
        // };

        this.toggleItems = function (parent) {
            parent.classList.toggle('list-item_open')
        }

/*        this.renderTest = function (data) {
            return `
            <div class="test">${data.name}</div>
            `
        }*/
    }

}
