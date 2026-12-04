import { useState } from "react"
import CreateCabinForm from "./CreateCabinForm"
import Button from "../../ui/Button"
import Modal from "../../ui/Modal"
function AddCabin() {
  const [isOpenModal, setisOpenModal] = useState(false)

  return (
    <div>
      <Button onClick={() => setisOpenModal((show) => !show)}>
        Add new cabin
      </Button>
      {isOpenModal && (
        <Modal onClose={() => setisOpenModal(false)}>
          <CreateCabinForm onCloseModal={() => setisOpenModal(false)} />
        </Modal>
      )}
    </div>
  )
}

export default AddCabin
